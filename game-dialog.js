// Общие диалоги для игр.
// Сначала пробуем обычные prompt()/alert(), а если браузер их не поддерживает
// (например, встроенный браузер MultiTool) — показываем своё окно.

(function () {
    const dialogState = {
        element: null,
        resolve: null,
        mode: "alert",
        previousFocus: null
    };

    // Запрашивает у пользователя строку. Возвращает строку или null при отмене.
    async function gameAsk(message, options) {
        const settings = options || {};

        try {
            const answer = window.prompt(message, settings.defaultValue || "");
            if (answer !== undefined) {
                return answer;
            }
        } catch (error) {
            // prompt() не поддерживается — используем своё окно ниже
        }

        return openDialog({
            mode: "prompt",
            title: settings.title || "Игра",
            message: message,
            defaultValue: settings.defaultValue || "",
            placeholder: settings.placeholder || "",
            submitText: settings.submitText || "ОК"
        });
    }

    // Показывает сообщение и ждёт, пока пользователь его закроет.
    // Если передать options.button, кнопка получит свою подпись,
    // а вместо системного alert() будет показано своё окно.
    async function gameSay(message, options) {
        const settings = options || {};

        if (!settings.button) {
            try {
                window.alert(message);
                return;
            } catch (error) {
                // alert() не поддерживается — используем своё окно ниже
            }
        }

        await openDialog({
            mode: "alert",
            title: settings.title || "Игра",
            message: message,
            button: settings.button
        });
    }

    function ensureDialog() {
        if (dialogState.element) {
            return dialogState.element;
        }

        const dialog = document.createElement("div");
        dialog.className = "game-dialog";
        dialog.setAttribute("role", "dialog");
        dialog.setAttribute("aria-modal", "true");
        dialog.innerHTML = `
            <div class="game-dialog__backdrop" data-game-dialog-cancel></div>
            <div class="game-dialog__card">
                <p class="game-dialog__title"></p>
                <p class="game-dialog__message"></p>
                <input class="game-dialog__input" type="text" autocomplete="off">
                <p class="game-dialog__error" role="alert"></p>
                <div class="game-dialog__actions">
                    <button class="game-dialog__button game-dialog__button--ghost" type="button" data-game-dialog-cancel>Отмена</button>
                    <button class="game-dialog__button game-dialog__button--primary" type="button" data-game-dialog-submit>ОК</button>
                </div>
            </div>
        `;

        const input = dialog.querySelector(".game-dialog__input");

        dialog.addEventListener("click", function (event) {
            if (event.target.closest("[data-game-dialog-cancel]")) {
                finishDialog(null);
                return;
            }

            if (event.target.closest("[data-game-dialog-submit]")) {
                submitDialog();
            }
        });

        dialog.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                submitDialog();
            } else if (event.key === "Escape") {
                event.preventDefault();
                finishDialog(null);
            }
        });

        input.addEventListener("input", function () {
            dialog.querySelector(".game-dialog__error").textContent = "";
        });

        document.body.appendChild(dialog);
        dialogState.element = dialog;

        return dialog;
    }

    function submitDialog() {
        const dialog = dialogState.element;

        if (dialogState.mode === "alert") {
            finishDialog(true);
            return;
        }

        const input = dialog.querySelector(".game-dialog__input");
        const value = input.value.trim();

        if (!value) {
            dialog.querySelector(".game-dialog__error").textContent = "Введите значение.";
            input.focus();
            return;
        }

        finishDialog(input.value);
    }

    function openDialog(options) {
        const dialog = ensureDialog();

        dialogState.mode = options.mode;
        dialogState.previousFocus = document.activeElement;

        dialog.querySelector(".game-dialog__title").textContent = options.title;
        dialog.querySelector(".game-dialog__message").textContent = options.message;
        dialog.querySelector(".game-dialog__error").textContent = "";

        const input = dialog.querySelector(".game-dialog__input");
        const cancelButton = dialog.querySelector(".game-dialog__button--ghost");
        const submitButton = dialog.querySelector(".game-dialog__button--primary");

        if (options.mode === "prompt") {
            input.hidden = false;
            input.value = options.defaultValue || "";
            input.placeholder = options.placeholder || "";
            cancelButton.hidden = false;
            submitButton.textContent = options.submitText || "ОК";
        } else {
            input.hidden = true;
            input.value = "";
            cancelButton.hidden = true;
            submitButton.textContent = options.button || "Понятно";
        }

        dialog.classList.add("game-dialog--open");
        document.body.classList.add("game-dialog-open");

        if (options.mode === "prompt") {
            input.focus();
            input.select();
        } else {
            submitButton.focus();
        }

        return new Promise(function (resolve) {
            dialogState.resolve = resolve;
        });
    }

    function finishDialog(value) {
        if (!dialogState.resolve) {
            return;
        }

        const resolve = dialogState.resolve;
        dialogState.resolve = null;

        dialogState.element.classList.remove("game-dialog--open");
        document.body.classList.remove("game-dialog-open");

        if (dialogState.previousFocus && dialogState.previousFocus.focus) {
            dialogState.previousFocus.focus();
        }

        resolve(value);
    }

    window.gameAsk = gameAsk;
    window.gameSay = gameSay;
})();
