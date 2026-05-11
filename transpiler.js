// transpiler.js

// --- Dictionary Data ---
const DictionaryData = {
    'ez_main': {
        title: "Starting Point",
        description: "Every program needs a place to start! The computer will look for this block and run everything inside it first.",
        secret: "int main() { ... }"
    },
    'ez_say': {
        title: "Say",
        description: "Makes the computer speak! It will print whatever you put inside it onto the Console.",
        secret: "std::cout << ... << std::endl;"
    },
    'ez_number_decl': {
        title: "Number Box",
        description: "Creates a small box in the computer's memory that can only hold a number (like 5, 10, or 42). Give it a name!",
        secret: "int myNumber = 0;"
    },
    'ez_text_decl': {
        title: "Text Box",
        description: "Creates a box that holds text (words and sentences). Grownups call this a 'String'.",
        secret: "std::string myText = \"\";"
    },
    'ez_assign': {
        title: "Put inside Box",
        description: "Takes a value and puts it inside a box you created earlier. It replaces whatever was in the box before!",
        secret: "boxName = newValue;"
    },
    'ez_var_get': {
        title: "Look inside Box",
        description: "Takes a peek inside a box to see what value is stored there so you can use it!",
        secret: "boxName"
    },
    'ez_math_op': {
        title: "Math Magic",
        description: "Do some math! You can add, subtract, multiply, or divide two numbers.",
        secret: "val1 + val2"
    },
    'ez_text_join': {
        title: "Join Words",
        description: "Glues two pieces of text together! Like joining 'Hello ' and 'World'.",
        secret: "text1 + text2"
    },
    'ez_text_length': {
        title: "Text Length",
        description: "Counts how many letters and spaces are in your text.",
        secret: "text.length()"
    },
    'ez_text_case': {
        title: "Change Case",
        description: "Makes your text SHOUT in UPPERCASE or whisper in lowercase.",
        secret: "Make string UPPER/lower"
    },
    'ez_text_char_at': {
        title: "Get Letter",
        description: "Grabs a single letter from a word at the number you choose. Remember, the first letter is 1!",
        secret: "text[index - 1]"
    },
    'text': {
        title: "Words",
        description: "Just simple words! You can type anything here.",
        secret: "\"Hello\""
    },
    'math_number': {
        title: "Number",
        description: "Just a plain old number.",
        secret: "42"
    }
};

// --- Custom Blockly Blocks ---
Blockly.defineBlocksWithJsonArray([
    {
        "type": "ez_main",
        "message0": "🚀 START %1 %2",
        "args0": [
            {"type": "input_dummy"},
            {"type": "input_statement", "name": "BODY"}
        ],
        "colour": 230,
        "tooltip": "The starting point of your program.",
        "helpUrl": ""
    },
    {
        "type": "ez_say",
        "message0": "💬 Say %1",
        "args0": [
            {"type": "input_value", "name": "TEXT"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 160,
        "tooltip": "Prints out something.",
        "helpUrl": ""
    },
    {
        "type": "ez_number_decl",
        "message0": "🔢 Number box named %1",
        "args0": [
            {"type": "field_input", "name": "VAR_NAME", "text": "score"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 330,
        "tooltip": "Creates a number variable."
    },
    {
        "type": "ez_text_decl",
        "message0": "🔤 Text box named %1",
        "args0": [
            {"type": "field_input", "name": "VAR_NAME", "text": "playerName"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 330,
        "tooltip": "Creates a text variable."
    },
    {
        "type": "ez_assign",
        "message0": "📥 Put %1 into box %2",
        "args0": [
            {"type": "input_value", "name": "VALUE"},
            {"type": "field_input", "name": "VAR_NAME", "text": "score"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 330,
        "tooltip": "Changes the value of a variable."
    },
    {
        "type": "ez_var_get",
        "message0": "📦 Box %1",
        "args0": [
            {"type": "field_input", "name": "VAR_NAME", "text": "score"}
        ],
        "output": null,
        "colour": 330,
        "tooltip": "Gets the value inside a box."
    },
    {
        "type": "ez_math_op",
        "message0": "🧮 %1 %2 %3",
        "args0": [
            {"type": "input_value", "name": "A"},
            {
                "type": "field_dropdown",
                "name": "OP",
                "options": [
                    ["+", "ADD"],
                    ["-", "MINUS"],
                    ["×", "MULTIPLY"],
                    ["÷", "DIVIDE"]
                ]
            },
            {"type": "input_value", "name": "B"}
        ],
        "inputsInline": true,
        "output": "Number",
        "colour": 230,
        "tooltip": "Perform a math operation."
    },
    {
        "type": "ez_text_join",
        "message0": "🔗 Join %1 and %2",
        "args0": [
            {"type": "input_value", "name": "A"},
            {"type": "input_value", "name": "B"}
        ],
        "inputsInline": true,
        "output": "String",
        "colour": 160,
        "tooltip": "Joins two pieces of text."
    },
    {
        "type": "ez_text_length",
        "message0": "📏 Length of %1",
        "args0": [
            {"type": "input_value", "name": "TEXT"}
        ],
        "output": "Number",
        "colour": 160,
        "tooltip": "Gets the number of letters in the text."
    },
    {
        "type": "ez_text_case",
        "message0": "🔠 Make %1 %2",
        "args0": [
            {"type": "input_value", "name": "TEXT"},
            {
                "type": "field_dropdown",
                "name": "CASE",
                "options": [
                    ["UPPERCASE", "UPPER"],
                    ["lowercase", "LOWER"]
                ]
            }
        ],
        "inputsInline": true,
        "output": "String",
        "colour": 160,
        "tooltip": "Changes text to all uppercase or all lowercase."
    },
    {
        "type": "ez_text_char_at",
        "message0": "🅰️ Letter number %1 of %2",
        "args0": [
            {"type": "input_value", "name": "INDEX"},
            {"type": "input_value", "name": "TEXT"}
        ],
        "inputsInline": true,
        "output": "String",
        "colour": 160,
        "tooltip": "Gets a specific letter from the text."
    }
]);

// --- C++ Generator ---
Blockly.CPP = new Blockly.Generator('CPP');
if (!Blockly.CPP.forBlock) Blockly.CPP.forBlock = Blockly.CPP;
Blockly.CPP.ORDER_ATOMIC = 0; // Fixes crash during code generation

Blockly.CPP.scrub_ = function(block, code, opt_thisOnly) {
    var nextBlock = block.nextConnection && block.nextConnection.targetBlock();
    var nextCode = opt_thisOnly ? '' : Blockly.CPP.blockToCode(nextBlock);
    return code + nextCode;
};

// Generator helper to indent
Blockly.CPP.indent = function(code) {
    if (!code) return code;
    return code.split('\n').map(line => '    ' + line).join('\n');
};

Blockly.CPP.forBlock['ez_main'] = function(block) {
    var statements_body = Blockly.CPP.statementToCode(block, 'BODY');
    var code = 'int main() {\n' + statements_body + '    return 0;\n}\n';
    return code;
};

Blockly.CPP.forBlock['ez_say'] = function(block) {
    var value_text = Blockly.CPP.valueToCode(block, 'TEXT', Blockly.CPP.ORDER_ATOMIC) || '""';
    var code = 'std::cout << ' + value_text + ' << std::endl;\n';
    return code;
};

Blockly.CPP.forBlock['ez_number_decl'] = function(block) {
    var text_var_name = block.getFieldValue('VAR_NAME');
    var code = 'int ' + text_var_name + ' = 0;\n';
    return code;
};

Blockly.CPP.forBlock['ez_text_decl'] = function(block) {
    var text_var_name = block.getFieldValue('VAR_NAME');
    var code = 'std::string ' + text_var_name + ' = "";\n';
    return code;
};

Blockly.CPP.forBlock['ez_assign'] = function(block) {
    var value = Blockly.CPP.valueToCode(block, 'VALUE', Blockly.CPP.ORDER_ATOMIC) || '0';
    var text_var_name = block.getFieldValue('VAR_NAME');
    var code = text_var_name + ' = ' + value + ';\n';
    return code;
};

Blockly.CPP.forBlock['text'] = function(block) {
    var text_value = block.getFieldValue('TEXT');
    return ['"' + text_value + '"', Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['math_number'] = function(block) {
    var number = block.getFieldValue('NUM');
    return [number, Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['ez_var_get'] = function(block) {
    var text_var_name = block.getFieldValue('VAR_NAME');
    return [text_var_name, Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['ez_math_op'] = function(block) {
    var op = block.getFieldValue('OP');
    var a = Blockly.CPP.valueToCode(block, 'A', Blockly.CPP.ORDER_ATOMIC) || '0';
    var b = Blockly.CPP.valueToCode(block, 'B', Blockly.CPP.ORDER_ATOMIC) || '0';
    var symbol = '+';
    if (op === 'MINUS') symbol = '-';
    else if (op === 'MULTIPLY') symbol = '*';
    else if (op === 'DIVIDE') symbol = '/';
    return ['(' + a + ' ' + symbol + ' ' + b + ')', Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['ez_text_join'] = function(block) {
    var a = Blockly.CPP.valueToCode(block, 'A', Blockly.CPP.ORDER_ATOMIC) || '""';
    var b = Blockly.CPP.valueToCode(block, 'B', Blockly.CPP.ORDER_ATOMIC) || '""';
    return ['std::string(' + a + ') + std::string(' + b + ')', Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['ez_text_length'] = function(block) {
    var text = Blockly.CPP.valueToCode(block, 'TEXT', Blockly.CPP.ORDER_ATOMIC) || '""';
    return ['std::string(' + text + ').length()', Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['ez_text_case'] = function(block) {
    var text = Blockly.CPP.valueToCode(block, 'TEXT', Blockly.CPP.ORDER_ATOMIC) || '""';
    var caseType = block.getFieldValue('CASE');
    var code = '[&]() { std::string s = ' + text + '; for(auto& c : s) c = ' + (caseType === 'UPPER' ? 'toupper(c)' : 'tolower(c)') + '; return s; }()';
    return [code, Blockly.CPP.ORDER_ATOMIC];
};

Blockly.CPP.forBlock['ez_text_char_at'] = function(block) {
    var index = Blockly.CPP.valueToCode(block, 'INDEX', Blockly.CPP.ORDER_ATOMIC) || '1';
    var text = Blockly.CPP.valueToCode(block, 'TEXT', Blockly.CPP.ORDER_ATOMIC) || '""';
    var code = 'std::string(1, std::string(' + text + ')[(' + index + ') - 1])';
    return [code, Blockly.CPP.ORDER_ATOMIC];
};

// --- JavaScript Generator (for simulation) ---
var JSGen = Blockly.JavaScript || javascript.javascriptGenerator;
if (!JSGen.forBlock) JSGen.forBlock = JSGen;

JSGen.forBlock['ez_main'] = function(block) {
    var statements_body = JSGen.statementToCode(block, 'BODY');
    var code = 'async function main() {\n' + statements_body + '}\nmain();\n';
    return code;
};

JSGen.forBlock['ez_say'] = function(block) {
    var value_text = JSGen.valueToCode(block, 'TEXT', JSGen.ORDER_ATOMIC) || "''";
    var code = 'printToConsole(' + value_text + ');\n';
    return code;
};

JSGen.forBlock['ez_number_decl'] = function(block) {
    var text_var_name = block.getFieldValue('VAR_NAME');
    var code = 'let ' + text_var_name + ' = 0;\n';
    return code;
};

JSGen.forBlock['ez_text_decl'] = function(block) {
    var text_var_name = block.getFieldValue('VAR_NAME');
    var code = 'let ' + text_var_name + ' = "";\n';
    return code;
};

JSGen.forBlock['ez_assign'] = function(block) {
    var value = JSGen.valueToCode(block, 'VALUE', JSGen.ORDER_ATOMIC) || '0';
    var text_var_name = block.getFieldValue('VAR_NAME');
    var code = text_var_name + ' = ' + value + ';\n';
    return code;
};

JSGen.forBlock['ez_var_get'] = function(block) {
    var text_var_name = block.getFieldValue('VAR_NAME');
    return [text_var_name, JSGen.ORDER_ATOMIC];
};

JSGen.forBlock['ez_math_op'] = function(block) {
    var op = block.getFieldValue('OP');
    var a = JSGen.valueToCode(block, 'A', JSGen.ORDER_ATOMIC) || '0';
    var b = JSGen.valueToCode(block, 'B', JSGen.ORDER_ATOMIC) || '0';
    var symbol = '+';
    if (op === 'MINUS') symbol = '-';
    else if (op === 'MULTIPLY') symbol = '*';
    else if (op === 'DIVIDE') symbol = '/';
    return ['(' + a + ' ' + symbol + ' ' + b + ')', JSGen.ORDER_ATOMIC];
};

JSGen.forBlock['ez_text_join'] = function(block) {
    var a = JSGen.valueToCode(block, 'A', JSGen.ORDER_ATOMIC) || '""';
    var b = JSGen.valueToCode(block, 'B', JSGen.ORDER_ATOMIC) || '""';
    return ['String(' + a + ') + String(' + b + ')', JSGen.ORDER_ATOMIC];
};

JSGen.forBlock['ez_text_length'] = function(block) {
    var text = JSGen.valueToCode(block, 'TEXT', JSGen.ORDER_ATOMIC) || "''";
    return ['String(' + text + ').length', JSGen.ORDER_ATOMIC];
};

JSGen.forBlock['ez_text_case'] = function(block) {
    var text = JSGen.valueToCode(block, 'TEXT', JSGen.ORDER_ATOMIC) || "''";
    var caseType = block.getFieldValue('CASE');
    var func = caseType === 'UPPER' ? 'toUpperCase()' : 'toLowerCase()';
    return ['String(' + text + ').' + func, JSGen.ORDER_ATOMIC];
};

JSGen.forBlock['ez_text_char_at'] = function(block) {
    var index = JSGen.valueToCode(block, 'INDEX', JSGen.ORDER_ATOMIC) || '1';
    var text = JSGen.valueToCode(block, 'TEXT', JSGen.ORDER_ATOMIC) || "''";
    return ['String(' + text + ').charAt((' + index + ') - 1)', JSGen.ORDER_ATOMIC];
};
