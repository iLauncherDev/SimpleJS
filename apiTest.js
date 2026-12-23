// One Line Comment

/* Multi
 * Line
 * Comment
 */

//var a = 4;
//var b = 2;
//var result = a + b;

function indirect_return(a)
{
    return a;
}

function my_function(a)
{
    //var result;
//
    //result = 20;

    return (indirect_return(a) + 5.31) * 0.2345;
}

var a = 0;
var b = 256;
var c;
var result = 2;

var stuckRef = globalThis;

label loop;

var test_plugin_function = globalThis["test_plugin_function"];

var max_iteration = 1000000;

class my_super_super_class {
    var super_super_value = 0;

    function super_super_change(a)
    {
        globalThis.test_plugin_function(super);

        super_super_value = a;
    }

    function constructor()
    {
        super_super_change(5 * 5);
    }
}

class my_super_class extends my_super_super_class {
    var super_value = 0;

    function super_change(a)
    {
        globalThis.test_plugin_function(super);

        super_value = a;
    }

    function constructor()
    {
        super.constructor();

        super_change(10 * 10);
    }
}

class my_class extends my_super_class {
    var default_value = 0;

    function num_change(a)
    {
        globalThis.test_plugin_function(super);

        default_value = a;
    }

    function constructor()
    {
        super.constructor();

        num_change(20 * 20);
    }
}

var my_a = new my_class(), my_b = new my_class();

my_a.self = my_a;
my_b.self = my_b;

my_a.loop = my_b;
my_b.loop = my_a;

var my_dynamic_string = create_dynamic_string();

my_dynamic_string[my_dynamic_string.length] = "Hello";
my_dynamic_string.length = 0;

my_dynamic_string[my_dynamic_string.length] = "Hello";
my_dynamic_string[my_dynamic_string.length] = " World Ç";

var funcValue1 = function (fucking_argument_0, fucking_argument_1) { return fucking_argument_0 + fucking_argument_1; }(1, 2);
var funcValue2 = (function (fucking_argument_0, fucking_argument_1) => fucking_argument_0 + fucking_argument_1) (1, 2);

for (var i = 0, len = 0; i < my_dynamic_string.length; i += len)
{
    var char = my_dynamic_string.charAt(i, &len);

    print(char);
}
print("\n");

print(funcValue1, "\n");
print(funcValue2, "\n");

var my_fucking_var = 10;

function change_my_fucking_var(my_fucking_ref)
{
    (*my_fucking_ref) *= 2;
}

print("my_fucking_var before change_my_fucking_var: ", my_fucking_var, "\n");
change_my_fucking_var(&my_fucking_var);

print(typeof my_fucking_var, "\n");
print("my_fucking_var after change_my_fucking_var: ", my_fucking_var, "\n");

test_plugin_function(my_dynamic_string, my_dynamic_string.length);

//var my_instance = new my_class();
//
//my_class.default_value = 393093902390;
//
//my_instance.super_super_change(439032093903);
//
//test_plugin_function(my_instance, my_instance.default_value, my_instance.super_value, my_instance.super_super_value);

return;

for (var index = 0; index <= max_iteration; index+=max_iteration/100)
{
    globalThis[index] = my_function(index);

    test_plugin_function(globalThis[index]);
}

globalThis[0.123456789123456789] = 0;
globalThis[0.123456789] = 0;
globalThis[0.5555] = 0;
globalThis[0.5] = 0;
globalThis[0.25] = 0;
globalThis[0.125] = 0;
globalThis[0] = 0;

globalThis.something_that.do_not_exists = 0;

//if (result)
//{
//    test_plugin_function(((a % b) + 1) == b, a, b);
//}
//else
//{
//    goto end_thing;
//}
