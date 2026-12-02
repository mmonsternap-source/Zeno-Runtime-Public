# Zeno 公开空壳模板混淆规则（核心保护规则已自动随 zeno-runtime.aar 携带）
-keep public class com.zero.shell.MainActivity { *; }
-keep class com.zero.shell.ZenoAdMobProvider { *; }
-dontwarn com.zero.shell.ZenoAdMobProvider
