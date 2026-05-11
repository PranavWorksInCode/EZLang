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
        description: "A simple number. You can do math with it!",
        secret: "42"
    },
    'controls_repeat_ext': {
        title: "Repeat Loop",
        description: "Does something over and over again for a certain number of times!",
        secret: "for (int i = 0; i < times; i++) { ... }"
    },
    'controls_whileUntil': {
        title: "While Loop",
        description: "Keeps doing something as long as a condition is true.",
        secret: "while (condition) { ... }"
    },
    'logic_compare': {
        title: "Compare",
        description: "Checks if two things are equal, or if one is bigger than the other.",
        secret: "a == b"
    },
    'logic_boolean': {
        title: "True/False",
        description: "Just a simple yes (true) or no (false).",
        secret: "true / false"
    },
    'ez_list_create': {
        title: "Create List",
        description: "Creates an empty Array where you can store lots of items in a specific order.",
        secret: "std::vector<std::string> myList;"
    },
    'ez_list_push': {
        title: "Add to List",
        description: "Puts a new item at the very end of your Array.",
        secret: "myList.push_back(value);"
    },
    'ez_list_get': {
        title: "Get from List",
        description: "Gets an item from your Array at a specific position. (1 is the first item!)",
        secret: "myList[index - 1]"
    },
    'ez_train_create': {
        title: "Create Train",
        description: "Creates a Linked List! Think of it like a train engine waiting for carriages.",
        secret: "std::list<std::string> myTrain;"
    },
    'ez_train_push': {
        title: "Attach Carriage",
        description: "Hooks a new carriage to the back of the train (Adds a node to the linked list).",
        secret: "myTrain.push_back(value);"
    },
    'ez_train_pop': {
        title: "Detach Carriage",
        description: "Removes the very first carriage from the front of the train.",
        secret: "myTrain.pop_front();"
    },
    'ez_class_decl': {
        title: "Blueprint (Class)",
        description: "Creates a 'Blueprint' for an object. You can put variables and actions inside it!",
        secret: "class Name { public: ... };"
    },
    'ez_class_decl_inherit': {
        title: "Child Blueprint",
        description: "Creates a Blueprint that copies everything from another Blueprint. (Inheritance!)",
        secret: "class Dog : public Animal { ... };"
    },
    'ez_class_method': {
        title: "Action (Method)",
        description: "An action that your Blueprint knows how to do. Put this inside a Blueprint!",
        secret: "void actionName() { ... }"
    },
    'ez_class_prop_number': {
        title: "Number Property",
        description: "A number variable that lives inside your Blueprint.",
        secret: "int propName = 0;"
    },
    'ez_class_prop_text': {
        title: "Text Property",
        description: "A text variable that lives inside your Blueprint.",
        secret: 'std::string propName = "";'
    },
    'ez_object_create': {
        title: "Make Object",
        description: "Builds a real Object using your Blueprint!",
        secret: "BlueprintName myObject;"
    },
    'ez_object_call': {
        title: "Tell Object to Act",
        description: "Tells an object you built to perform one of its Actions.",
        secret: "myObject.actionName();"
    },
    'ez_object_get': {
        title: "Look at Property",
        description: "Looks at a variable inside an object.",
        secret: "myObject.propertyName"
    },
    'ez_object_set': {
        title: "Change Property",
        description: "Changes a variable inside an object.",
        secret: "myObject.propertyName = value;"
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
    },
    {
        "type": "ez_list_create",
        "message0": "📚 Create List named %1",
        "args0": [
            {"type": "field_input", "name": "VAR_NAME", "text": "myList"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 260,
        "tooltip": "Creates a new empty list (Array/Vector)."
    },
    {
        "type": "ez_list_push",
        "message0": "📥 Add %1 to List %2",
        "args0": [
            {"type": "input_value", "name": "VALUE"},
            {"type": "field_input", "name": "VAR_NAME", "text": "myList"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 260,
        "tooltip": "Adds an item to the end of the list."
    },
    {
        "type": "ez_list_get",
        "message0": "👀 Item number %1 from List %2",
        "args0": [
            {"type": "input_value", "name": "INDEX"},
            {"type": "field_input", "name": "VAR_NAME", "text": "myList"}
        ],
        "output": null,
        "colour": 260,
        "tooltip": "Gets an item from the list."
    },
    {
        "type": "ez_train_create",
        "message0": "🚂 Create Train named %1",
        "args0": [
            {"type": "field_input", "name": "VAR_NAME", "text": "myTrain"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 10,
        "tooltip": "Creates a new Train (Linked List)."
    },
    {
        "type": "ez_train_push",
        "message0": "🚃 Attach carriage %1 to Train %2",
        "args0": [
            {"type": "input_value", "name": "VALUE"},
            {"type": "field_input", "name": "VAR_NAME", "text": "myTrain"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 10,
        "tooltip": "Adds a carriage to the end of the train."
    },
    {
        "type": "ez_train_pop",
        "message0": "💨 Detach first carriage from Train %1",
        "args0": [
            {"type": "field_input", "name": "VAR_NAME", "text": "myTrain"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 10,
        "tooltip": "Removes the first carriage from the train."
    },
    {
        "type": "ez_class_decl",
        "message0": "🏗️ Blueprint named %1",
        "args0": [
            {"type": "field_input", "name": "CLASS_NAME", "text": "Animal"}
        ],
        "message1": "Inside: %1",
        "args1": [
            {"type": "input_statement", "name": "MEMBERS"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 290,
        "tooltip": "Defines a new class (Blueprint)."
    },
    {
        "type": "ez_class_decl_inherit",
        "message0": "🏗️ Blueprint %1 that copies %2",
        "args0": [
            {"type": "field_input", "name": "CLASS_NAME", "text": "Dog"},
            {"type": "field_input", "name": "PARENT_NAME", "text": "Animal"}
        ],
        "message1": "Inside: %1",
        "args1": [
            {"type": "input_statement", "name": "MEMBERS"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 290,
        "tooltip": "Defines a class that inherits from another."
    },
    {
        "type": "ez_class_method",
        "message0": "⚙️ Action %1",
        "args0": [
            {"type": "field_input", "name": "METHOD_NAME", "text": "speak"}
        ],
        "message1": "Do: %1",
        "args1": [
            {"type": "input_statement", "name": "BODY"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 290,
        "tooltip": "Defines a method inside a Blueprint."
    },
    {
        "type": "ez_class_prop_number",
        "message0": "⚙️ Number Property %1",
        "args0": [
            {"type": "field_input", "name": "PROP_NAME", "text": "age"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 290,
        "tooltip": "Defines a number property inside a Blueprint."
    },
    {
        "type": "ez_class_prop_text",
        "message0": "⚙️ Text Property %1",
        "args0": [
            {"type": "field_input", "name": "PROP_NAME", "text": "name"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 290,
        "tooltip": "Defines a text property inside a Blueprint."
    },
    {
        "type": "ez_object_create",
        "message0": "🐕 Make new %1 named %2",
        "args0": [
            {"type": "field_input", "name": "CLASS_NAME", "text": "Animal"},
            {"type": "field_input", "name": "OBJ_NAME", "text": "myPet"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 20,
        "tooltip": "Creates an instance (Object) of a Blueprint."
    },
    {
        "type": "ez_object_call",
        "message0": "▶️ Tell %1 to %2",
        "args0": [
            {"type": "field_input", "name": "OBJ_NAME", "text": "myPet"},
            {"type": "field_input", "name": "METHOD_NAME", "text": "speak"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 20,
        "tooltip": "Calls an action on an Object."
    },
    {
        "type": "ez_object_get",
        "message0": "👀 Look at %1 's %2",
        "args0": [
            {"type": "field_input", "name": "OBJ_NAME", "text": "myPet"},
            {"type": "field_input", "name": "PROP_NAME", "text": "name"}
        ],
        "output": null,
        "colour": 20,
        "tooltip": "Gets a property from an Object."
    },
    {
        "type": "ez_object_set",
        "message0": "📥 Put %1 into %2 's %3",
        "args0": [
            {"type": "input_value", "name": "VALUE"},
            {"type": "field_input", "name": "OBJ_NAME", "text": "myPet"},
            {"type": "field_input", "name": "PROP_NAME", "text": "name"}
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 20,
        "tooltip": "Sets a property on an Object."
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

// Logic & Loops C++ Generators
Blockly.CPP.forBlock['logic_compare'] = function(block) {
    var op = block.getFieldValue('OP');
    var opMap = {'EQ': '==', 'NEQ': '!=', 'LT': '<', 'LTE': '<=', 'GT': '>', 'GTE': '>='};
    var operator = opMap[op];
    var a = Blockly.CPP.valueToCode(block, 'A', Blockly.CPP.ORDER_ATOMIC) || '0';
    var b = Blockly.CPP.valueToCode(block, 'B', Blockly.CPP.ORDER_ATOMIC) || '0';
    return ['(' + a + ' ' + operator + ' ' + b + ')', Blockly.CPP.ORDER_ATOMIC];
};
Blockly.CPP.forBlock['logic_boolean'] = function(block) {
    var code = (block.getFieldValue('BOOL') == 'TRUE') ? 'true' : 'false';
    return [code, Blockly.CPP.ORDER_ATOMIC];
};
Blockly.CPP.forBlock['controls_repeat_ext'] = function(block) {
    var repeats = Blockly.CPP.valueToCode(block, 'TIMES', Blockly.CPP.ORDER_ATOMIC) || '0';
    var branch = Blockly.CPP.statementToCode(block, 'DO');
    var uniqueI = 'i_' + block.id.replace(/[^a-zA-Z0-9]/g, '');
    var code = 'for (int ' + uniqueI + ' = 0; ' + uniqueI + ' < ' + repeats + '; ' + uniqueI + '++) {\n' + branch + '}\n';
    return code;
};
Blockly.CPP.forBlock['controls_whileUntil'] = function(block) {
    var until = block.getFieldValue('MODE') == 'UNTIL';
    var argument0 = Blockly.CPP.valueToCode(block, 'BOOL', Blockly.CPP.ORDER_ATOMIC) || 'false';
    var branch = Blockly.CPP.statementToCode(block, 'DO');
    if (until) {
        argument0 = '!' + argument0;
    }
    return 'while (' + argument0 + ') {\n' + branch + '}\n';
};

// Collections C++ Generators
Blockly.CPP.forBlock['ez_list_create'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    return 'std::vector<std::string> ' + varName + ';\n';
};
Blockly.CPP.forBlock['ez_list_push'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    var value = Blockly.CPP.valueToCode(block, 'VALUE', Blockly.CPP.ORDER_ATOMIC) || '""';
    return varName + '.push_back(std::string(' + value + '));\n';
};
Blockly.CPP.forBlock['ez_list_get'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    var index = Blockly.CPP.valueToCode(block, 'INDEX', Blockly.CPP.ORDER_ATOMIC) || '1';
    return [varName + '[(' + index + ') - 1]', Blockly.CPP.ORDER_ATOMIC];
};
Blockly.CPP.forBlock['ez_train_create'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    return 'std::list<std::string> ' + varName + ';\n';
};
Blockly.CPP.forBlock['ez_train_push'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    var value = Blockly.CPP.valueToCode(block, 'VALUE', Blockly.CPP.ORDER_ATOMIC) || '""';
    return varName + '.push_back(std::string(' + value + '));\n';
};
Blockly.CPP.forBlock['ez_train_pop'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    return varName + '.pop_front();\n';
};

// OOP C++ Generators
Blockly.CPP.forBlock['ez_class_decl'] = function(block) {
    var className = block.getFieldValue('CLASS_NAME');
    var members = Blockly.CPP.statementToCode(block, 'MEMBERS');
    return 'class ' + className + ' {\npublic:\n' + members + '};\n';
};
Blockly.CPP.forBlock['ez_class_decl_inherit'] = function(block) {
    var className = block.getFieldValue('CLASS_NAME');
    var parentName = block.getFieldValue('PARENT_NAME');
    var members = Blockly.CPP.statementToCode(block, 'MEMBERS');
    return 'class ' + className + ' : public ' + parentName + ' {\npublic:\n' + members + '};\n';
};
Blockly.CPP.forBlock['ez_class_method'] = function(block) {
    var methodName = block.getFieldValue('METHOD_NAME');
    var body = Blockly.CPP.statementToCode(block, 'BODY');
    return 'virtual void ' + methodName + '() {\n' + body + '}\n';
};
Blockly.CPP.forBlock['ez_class_prop_number'] = function(block) {
    return 'int ' + block.getFieldValue('PROP_NAME') + ' = 0;\n';
};
Blockly.CPP.forBlock['ez_class_prop_text'] = function(block) {
    return 'std::string ' + block.getFieldValue('PROP_NAME') + ' = "";\n';
};
Blockly.CPP.forBlock['ez_object_create'] = function(block) {
    var className = block.getFieldValue('CLASS_NAME');
    var objName = block.getFieldValue('OBJ_NAME');
    return className + ' ' + objName + ';\n';
};
Blockly.CPP.forBlock['ez_object_call'] = function(block) {
    var objName = block.getFieldValue('OBJ_NAME');
    var methodName = block.getFieldValue('METHOD_NAME');
    return objName + '.' + methodName + '();\n';
};
Blockly.CPP.forBlock['ez_object_get'] = function(block) {
    var objName = block.getFieldValue('OBJ_NAME');
    var propName = block.getFieldValue('PROP_NAME');
    return [objName + '.' + propName, Blockly.CPP.ORDER_ATOMIC];
};
Blockly.CPP.forBlock['ez_object_set'] = function(block) {
    var value = Blockly.CPP.valueToCode(block, 'VALUE', Blockly.CPP.ORDER_ATOMIC) || '0';
    var objName = block.getFieldValue('OBJ_NAME');
    var propName = block.getFieldValue('PROP_NAME');
    return objName + '.' + propName + ' = ' + value + ';\n';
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

// Collections JS Generators
JSGen.forBlock['ez_list_create'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    return 'var ' + varName + ' = [];\n';
};
JSGen.forBlock['ez_list_push'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    var value = JSGen.valueToCode(block, 'VALUE', JSGen.ORDER_ATOMIC) || "''";
    return varName + '.push(String(' + value + '));\n';
};
JSGen.forBlock['ez_list_get'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    var index = JSGen.valueToCode(block, 'INDEX', JSGen.ORDER_ATOMIC) || '1';
    return [varName + '[(' + index + ') - 1]', JSGen.ORDER_ATOMIC];
};
JSGen.forBlock['ez_train_create'] = JSGen.forBlock['ez_list_create'];
JSGen.forBlock['ez_train_push'] = JSGen.forBlock['ez_list_push'];
JSGen.forBlock['ez_train_pop'] = function(block) {
    var varName = block.getFieldValue('VAR_NAME');
    return varName + '.shift();\n';
};

// OOP JS Generators
JSGen.forBlock['ez_class_decl'] = function(block) {
    var className = block.getFieldValue('CLASS_NAME');
    var members = JSGen.statementToCode(block, 'MEMBERS');
    return 'class ' + className + ' {\n' + members + '}\n';
};
JSGen.forBlock['ez_class_decl_inherit'] = function(block) {
    var className = block.getFieldValue('CLASS_NAME');
    var parentName = block.getFieldValue('PARENT_NAME');
    var members = JSGen.statementToCode(block, 'MEMBERS');
    return 'class ' + className + ' extends ' + parentName + ' {\n' + members + '}\n';
};
JSGen.forBlock['ez_class_method'] = function(block) {
    var methodName = block.getFieldValue('METHOD_NAME');
    var body = JSGen.statementToCode(block, 'BODY');
    return methodName + '() {\n' + body + '}\n';
};
JSGen.forBlock['ez_class_prop_number'] = function(block) {
    return block.getFieldValue('PROP_NAME') + ' = 0;\n';
};
JSGen.forBlock['ez_class_prop_text'] = function(block) {
    return block.getFieldValue('PROP_NAME') + ' = "";\n';
};
JSGen.forBlock['ez_object_create'] = function(block) {
    var className = block.getFieldValue('CLASS_NAME');
    var objName = block.getFieldValue('OBJ_NAME');
    return 'var ' + objName + ' = new ' + className + '();\n';
};
JSGen.forBlock['ez_object_call'] = function(block) {
    var objName = block.getFieldValue('OBJ_NAME');
    var methodName = block.getFieldValue('METHOD_NAME');
    return objName + '.' + methodName + '();\n';
};
JSGen.forBlock['ez_object_get'] = function(block) {
    var objName = block.getFieldValue('OBJ_NAME');
    var propName = block.getFieldValue('PROP_NAME');
    return [objName + '.' + propName, JSGen.ORDER_ATOMIC];
};
JSGen.forBlock['ez_object_set'] = function(block) {
    var value = JSGen.valueToCode(block, 'VALUE', JSGen.ORDER_ATOMIC) || '0';
    var objName = block.getFieldValue('OBJ_NAME');
    var propName = block.getFieldValue('PROP_NAME');
    return objName + '.' + propName + ' = ' + value + ';\n';
};
