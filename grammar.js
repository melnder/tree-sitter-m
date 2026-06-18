/**
 * @file Tree sitter parser for M lang.
 * @author Melker Melander <3melker@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "m",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
