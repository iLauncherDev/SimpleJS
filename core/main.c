#include <default.h>
#include <lib/map_list.h>
#include <vm.h>
#include <mm/gc.h>
#include <builtin_object/dynamic_string.h>
#include <builtin_object/dynamic_object.h>

void simplejs_initialize_composite_list();

simplejs_status_t SIMPLEJS_API simplejs_init()
{
    simplejs_status_t status = SIMPLEJS_STATUS_SUCCESS;

    SIMPLEJS_REQUIRE_SUCCESS(simplejs_platform_init(), result, status);

    SIMPLEJS_REQUIRE_SUCCESS(simplejs_init_map_list_pool(), result, status);

    simplejs_initialize_composite_list();

    SIMPLEJS_REQUIRE_SUCCESS(simplejs_init_vm(), result, status);
    SIMPLEJS_REQUIRE_SUCCESS(simplejs_init_object(), result, status);
    SIMPLEJS_REQUIRE_SUCCESS(simplejs_init_gc(), result, status);
    SIMPLEJS_REQUIRE_SUCCESS(simplejs_builtin_init_dynamic_string(), result, status);
    SIMPLEJS_REQUIRE_SUCCESS(simplejs_builtin_init_dynamic_object(), result, status);

result:
    return status;
}

void SIMPLEJS_API simplejs_uninit()
{
    simplejs_builtin_uninit_dynamic_string();
    simplejs_builtin_uninit_dynamic_object();

    simplejs_uninit_object();

    simplejs_uninit_vm();

    simplejs_uninit_map_list_pool();
}
