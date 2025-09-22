module.exports = {
  extends: ["stylelint-config-rational-order"],
  plugins: ["stylelint-order", "stylelint-config-rational-order/plugin"],
  overrides: [
    {
      files: ["*.scss", "**/*.scss"],
      extends: ["stylelint-config-standard-scss"]
    },
    {
      files: ["*.vue", "**/*.vue"],
      extends: ["stylelint-config-standard-scss", "stylelint-config-standard-vue/scss"]
    }
  ],
  rules: {
    "order/properties-order": [],
    "plugin/rational-order": [
      true,
      {
        "border-in-box-model": false,
        "empty-line-between-groups": false
      }
    ],
    "no-descending-specificity": null, // ? Не допускайте, чтобы селекторы с более низкой специфичностью следовали за селекторами с более высокой специфичностью.
    "declaration-block-no-duplicate-custom-properties": true, // ! Запретить дублирование пользовательских свойств в блоках объявлений.
    "declaration-block-no-duplicate-properties": true, // ! Запретить дублирование свойств в блоках объявлений.
    "font-family-no-duplicate-names": true, // ! Запретить дублирование имён в семействах шрифтов
    "keyframe-block-no-duplicate-selectors": true, // ! Запретить дублирование селекторов в блоках ключевых кадров.
    "no-duplicate-at-import-rules": true, // ! Запретить дублирование правил @import
    "no-duplicate-selectors": true, // ! Запретить дублирование селекторов.
    "block-no-empty": true, // ! Запретите использование пустых блоков.
    "comment-no-empty": null, // * Разрешить использование пустых комментариев.
    "no-empty-source": null, // * Разрешить использование пустых источников.
    "at-rule-prelude-no-invalid": null, // * Разрешить использовать at правила без двойных дефизов
    "color-no-invalid-hex": true, // ! Запред невалидных hex цветов
    "function-calc-no-unspaced-operator": true, // ! Запрет невалидных математических операторов
    "keyframe-declaration-no-important": true, // ! Запрет ненужных !important
    "media-query-no-invalid": true, // !Запрет невалидных медиа запросов
    "named-grid-areas-no-invalid": true, // ! Запрет невалидных grid сеток
    "no-invalid-double-slash-comments": null, // * Разрешить краткие комментарии
    "no-invalid-position-at-import-rule": true, // ! Запрет невалидных позиций @import
    "no-invalid-position-declaration": true, // ! Запрет невалидных позиций
    "string-no-newline": null, // * Разрешить переводы строк
    "syntax-string-no-invalid": true, // ! Запред невалидного синтаксиса
    "custom-property-no-missing-var-function": true, //! Запрет переменных без var
    "nesting-selector-no-missing-scoping-root": true, //! Запрет невалидного нестинга
    "function-linear-gradient-no-nonstandard-direction": true, //! Запрет невалидных направлений 
    "selector-anb-no-unmatchable": true, //! Запрет невалидых пар селекторов
    "annotation-no-unknown": true, //! Запрет невалидных анотаций
    "declaration-property-value-no-unknown": true, //! Запрет невалидных значений
    "function-no-unknown": true, //! Запрет невалидных функций
    "media-feature-name-no-unknown": true, //! Зарпет невалидных медиа
    "media-feature-name-value-no-unknown": true, //! Запрет невалидных значеинй медиа
    "no-unknown-animations": true, //! Запрет невалидных анимаций
    "property-no-unknown": true, //! Запрет невалидных свойств
    "selector-pseudo-class-no-unknown": true, //!Запрет невалидных подклассов
    "selector-pseudo-element-no-unknown": true, //! Запрет невалидных псевдоэлементов
    "unit-no-unknown": true, //! Запрет невалидных единиц
    "rule-empty-line-before": "never",
    "declaration-block-no-redundant-longhand-properties": [
      true,
      {
        "ignoreShorthands": ["flex-flow"]
      }
    ]
  }
};