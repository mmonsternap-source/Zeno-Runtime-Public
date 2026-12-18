plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.zero.shell"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.developer.myzerogame"
        minSdk = 21
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    androidResources {
        ignoreAssetsPattern = "!.svn:!.git:!.ds_store:!*.scc:!CVS:!thumbs.db:!picasa.ini:!*~:!test_assert_define.js:!test_base_module1.mjs:!test_base_module2.mjs:!test_module_import_dynamic.js:!test_polyfill_date.js"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    // 引入已混淆的 Zeno 核心运行时 AAR（不含任何明文核心源码）
    implementation(files("libs/zeno-runtime.aar"))

    // 本地 AAR 不会传递第三方依赖，必须保留 QuickJS
    implementation("wang.harlon.quickjs:wrapper-android:3.2.3")
}

tasks.configureEach {
    if (name.startsWith("merge") && name.endsWith("Assets")) {
        doLast {
            val junk = setOf(
                "test_assert_define.js",
                "test_base_module1.mjs",
                "test_base_module2.mjs",
                "test_module_import_dynamic.js",
                "test_polyfill_date.js"
            )
            outputs.files.files.forEach { dir ->
                if (dir.isDirectory) {
                    junk.forEach { f ->
                        val target = java.io.File(dir, f)
                        if (target.isFile) target.delete()
                    }
                }
            }
        }
    }
}
