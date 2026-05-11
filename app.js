// app.js

document.addEventListener('DOMContentLoaded', () => {
    const btnTranspile = document.getElementById('btn-transpile');
    const btnRun = document.getElementById('btn-run');
    const cppOutput = document.getElementById('cpp-code');
    const consoleBody = document.getElementById('console-body');
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const tutorialContent = document.getElementById('tutorial-content');

    // --- Initialize Blockly ---
    const workspace = Blockly.inject('blocklyDiv', {
        toolbox: document.getElementById('toolbox'),
        scrollbars: true,
        trashcan: true,
        theme: Blockly.Theme.defineTheme('modern', {
            'base': Blockly.Themes.Classic,
            'componentStyles': {
                'workspaceBackgroundColour': '#ffffff',
                'toolboxBackgroundColour': '#f1f5f9',
                'toolboxForegroundColour': '#334155',
                'flyoutBackgroundColour': '#f8fafc'
            }
        })
    });

    // Add default blocks to workspace
    const defaultBlocks = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="ez_main" x="50" y="50"><statement name="BODY"><block type="ez_number_decl"><field name="VAR_NAME">score</field><next><block type="ez_assign"><field name="VAR_NAME">score</field><value name="VALUE"><block type="math_number"><field name="NUM">100</field></block></value><next><block type="ez_say"><value name="TEXT"><block type="ez_var_get"><field name="VAR_NAME">score</field></block></value><next><block type="ez_text_decl"><field name="VAR_NAME">name</field><next><block type="ez_assign"><field name="VAR_NAME">name</field><value name="VALUE"><block type="text"><field name="TEXT">EZLang Kid</field></block></value><next><block type="ez_say"><value name="TEXT"><block type="ez_var_get"><field name="VAR_NAME">name</field></block></value></block></next></block></next></block></next></block></next></block></next></block></statement></block></xml>';
    Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(defaultBlocks), workspace);

    // --- Dictionary / Tutorial Logic ---
    function updateDictionary(blockType) {
        const info = DictionaryData[blockType];
        if (!info) return; // If block not in our dictionary, ignore

        tutorialContent.innerHTML = `
            <div class="tut-card fade-in">
                <h3>${info.title}</h3>
                <p>${info.description}</p>
                <div class="cpp-secret">
                    <strong>Grown-up Secret:</strong><br>
                    ${info.secret}
                </div>
            </div>
        `;
    }

    workspace.addChangeListener((event) => {
        // Detect block clicks
        if (event.type === Blockly.Events.CLICK || event.type === Blockly.Events.SELECTED) {
            const blockId = event.blockId;
            if (blockId) {
                const block = workspace.getBlockById(blockId);
                if (block) {
                    updateDictionary(block.type);
                }
            }
        }
        
        // Auto-update C++ Code on any change
        if (event.type !== Blockly.Events.UI) {
            updateCppCode();
        }
    });

    // --- UI Tabs ---
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.target).classList.add('active');
        });
    });

    // --- Transpile & Run Logic ---
    function updateCppCode() {
        const includes = "#include <iostream>\n#include <string>\n#include <vector>\n#include <list>\n\n";
        const cpp = Blockly.CPP.workspaceToCode(workspace);
        cppOutput.textContent = includes + cpp;
    }

    btnTranspile.addEventListener('click', () => {
        updateCppCode();
        tabs[0].click(); // Switch to C++ tab
    });

    window.printToConsole = function(msg) {
        const line = document.createElement('div');
        line.className = 'run-output';
        line.textContent = "> " + msg;
        consoleBody.appendChild(line);
        consoleBody.scrollTop = consoleBody.scrollHeight;
    };

    btnRun.addEventListener('click', () => {
        // Clear console
        consoleBody.innerHTML = '<span class="system-msg">Compiling and running blocks...</span><br><br>';
        tabs[1].click(); // Switch to Console tab

        try {
            var JSGen = Blockly.JavaScript || javascript.javascriptGenerator;
            const jsCode = JSGen.workspaceToCode(workspace);
            // Execute it safely
            eval(jsCode);
            
            setTimeout(() => {
                const successMsg = document.createElement('div');
                successMsg.className = 'system-msg';
                successMsg.style.marginTop = '10px';
                successMsg.textContent = "Program finished successfully.";
                consoleBody.appendChild(successMsg);
                consoleBody.scrollTop = consoleBody.scrollHeight;
            }, 100);
            
        } catch (e) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-output';
            errorMsg.textContent = "Error: " + e.message;
            consoleBody.appendChild(errorMsg);
        }
    });

    // Initial Transpile
    updateCppCode();
});
