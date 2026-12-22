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
            // 禁止 AGP 写入 Git 版本元信息 (META-INF/version-control-info.textproto)
            vcsInfo {
                include = false
            }
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    androidResources {
        ignoreAssetsPattern = "!main.scene.json:!test_assert_define.js:!test_base_module1.mjs:!test_base_module2.mjs:!test_module_import_dynamic.js:!test_polyfill_date.js:!.svn:!.git:!.ds_store:!*.scc:.*:!CVS:!thumbs.db:!picasa.ini:!*~"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    packaging {
        resources {
            excludes += setOf("kotlin-tooling-metadata.json")
        }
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
                "main.scene.json",
                "test_assert_define.js",
                "test_base_module1.mjs",
                "test_base_module2.mjs",
                "test_module_import_dynamic.js",
                "test_polyfill_date.js"
            )
            outputs.files.files.forEach { dir ->
                if (dir.isDirectory) {
                    dir.walkTopDown().forEach { f ->
                        if (f.isFile && f.name in junk) f.delete()
                    }
                }
            }
        }
    }
}
