# Pop PHP Snippets

Pop PHP Snippets is a curated PHP code snippet pack for Visual Studio Code. It provides short prefixes for classes, interfaces, traits, properties, constructors, methods, constants, closures, and arrow functions, including typed templates and constructor property promotion. The snippets use native PHP syntax and have no framework or runtime dependency.

**[Install](#install-and-compatibility)**

![Step-by-step PHP snippet workflow: file, class, constructor with property promotion, constant, and method](docs/demo.gif)

## Prefix conventions

Prefixes combine short cues for the construct, visibility, type, and function form. Many snippets offer both an abbreviated prefix and a more explicit alias.

| Cue | Meaning | Examples |
| --- | --- | --- |
| `i` | interface | `icl`, `ifun`, `itfun`, `ibfun` |
| `a` | abstract | `acl`, `afun`, `atfun` |
| `pu` | public | `puco`, `pui`, `puint`, `pucos` |
| `pri` | private | `prico`, `prii`, `prifun` |
| `pro` | protected | `proi`, `profun` |
| `c` at the start of a property prefix | constructor property promotion | `cprii`, `cpus` |
| `s` | static | `sfun`, `sfn`; anonymous static functions use `asfun` |
| type cue | return/property/constant type | `i` = int, `f` = float, `b` = bool, `s`/`str` = string, `ar` = array, `v` = void, `m` = mixed |
| `fun` / `fn` | function / arrow function | `fun`, `strfun`, `fn`, `tfn` |
| `con` | constructor | `con`, `conarg`, `conprop` |

`pu`, `pri`, and `pro` distinguish visibility. In typed prefixes, the following letters identify the type: for example, `prii` means private int property, while `cpus` means public string constructor-promoted property. `i` at the beginning of method prefixes means interface, as in `ifun`; it does not mean integer there.

## Snippet groups

### PHP opening tag and strict types

| Prefix | Inserts |
| --- | --- |
| `php` | `<?php` and blank lines for continued typing |
| `phpstrict` | PHP opening tag plus `declare(strict_types=1);` |
| `strict` | `declare(strict_types=1);` |

### Classes, interfaces, and traits

| Prefix | Inserts |
| --- | --- |
| `phpclass` | Opening tag and a choice of class, interface, trait, or abstract class |
| `class` | Class skeleton |
| `icl`, `iclass`, `interface` | Interface skeleton |
| `acl`, `aclass`, `abstract class` | Abstract class skeleton |
| `cli` | Class implementing an interface |
| `clx` | Class extending a base class |
| `clxi` | Class extending a base class and implementing an interface |
| `trait` | Trait skeleton |

Class-like snippets use the current file name as a starting name and capitalize characters after common separators. Review the generated identifier, especially for unusual file names.

### Interface and abstract methods

| Prefix family | Inserts |
| --- | --- |
| `ifun` | A method for an interface |
| `itfun`, `itypefun` | A typed method for an interface; choose int, float, string, bool, array, or void |
| `ibfun`, `iboolfun` | A bool method for an interface |
| `iinfun`, `iintfun` | An int method for an interface |
| `iffun`, `ifloatfun` | A float method for an interface |
| `istrfun`, `istringfun` | A string method for an interface |
| `iarfun`, `iarrayfun` | An array method for an interface |
| `ivfun`, `ivoidfun` | A void method for an interface |
| `afun`, `apfun` | An abstract public method |
| `aprofun` | An abstract protected method |
| `atfun`, `atypefun` | An abstract public method with selectable return type |
| `aprotfun`, `aprotypefun` | An abstract protected method with selectable return type |

### Constants

| Prefix family | Inserts |
| --- | --- |
| `puco`, `const` | A public constant |
| `pucoi` | A public int constant |
| `pucof` | A public float constant |
| `pucos` | A public string constant |
| `pucoar` | A public array constant |
| `pucob` | A public bool constant |
| `prico`, `priconst` | A private constant |
| `pricoi`, `pricof`, `pricos`, `pricoar`, `pricob` | Private int, float, string, array, and bool constants respectively |

**Version requirement:** typed class constants require PHP 8.3 or later. The untyped constant snippets do not have this requirement.

### Properties

| Prefix family | Inserts |
| --- | --- |
| `prop` | A property with a modifier choice |
| `tprop` | A typed property with a modifier and common type choice |
| `prii` / `priint`, `prif` / `prifloat`, `prib` / `pribool`, `pris` / `pristring`, `priar` / `priarray` | Private typed property |
| `proi` / `proint`, `prof` / `profloat`, `prob` / `probool`, `pros` / `prostring`, `proar` / `proarray` | Protected typed property |
| `pui` / `puint`, `puf` / `pufloat`, `pub` / `pubool`, `pus` / `pustring`, `puar` / `puarray` | Public typed property |

### Constructors and property promotion

| Prefix | Inserts |
| --- | --- |
| `con` | An empty constructor |
| `conarg`, `conpar` | A constructor with a parameter and matching property assignment |
| `mcon`, `conprop` | A multiline constructor with a property promotion placeholder |
| `cprii`, `cpriint` | An int private property promotion |
| `cprif`, `cprifloat` | A float private property promotion |
| `cprib`, `cpribool` | A bool private property promotion |
| `cpris`, `cpristring` | A string private property promotion |
| `cpriar`, `cpriarray` | An array private property promotion |
| `cproi`, `cproint` through `cproar`, `cproarray` | Protected int, float, bool, string, or array property promotion |
| `cpui`, `cpuint` through `cpuar`, `cpuarray` | Public int, float, bool, string, or array property promotion |

Property promotion requires PHP 8.0 or later. It is available for private, protected, and public visibility and the common types listed by the snippets.

### Methods and functions

| Prefix | Inserts |
| --- | --- |
| `fun` | A public method |
| `profun` | A protected method |
| `prifun` | A private method |
| `sfun` | A public static method |
| `bfun`, `boolfun` | A bool public function |
| `infun`, `intfun` | An int public function |
| `ffun`, `floatfun` | A float public function |
| `strfun`, `stringfun` | A string public function |
| `arfun`, `arrayfun` | An array public function |
| `vfun`, `voidfun` | A void public function |
| `mfun`, `mixfun`, `mixedfun` | A mixed public function |
| `anfun`, `asfun` / `ansfun` | Anonymous function, optionally static |
| `antfun`, `astfun` | Typed anonymous function, optionally static |
| `fn` | Arrow function |
| `sfn`, `static fn` | Static arrow function |
| `tfn` | Typed arrow function |
| `stfn`, `static tfn` | Static typed arrow function |

Typed choices are intentionally compact and cover common scalar and array types. Edit the type or body after insertion for other PHP types and signatures.

## Install and compatibility

Install **Pop PHP Snippets** from the VS Code Extensions view, or run **Extensions: Install from VSIX...** to install a locally packaged build. The Marketplace extension ID is `dmitrach.pop-php-snippets`.

You can also use the snippet file directly: copy `php-global.code-snippets` into your VS Code user snippets directory, or open **Command Palette → Snippets: Configure User Snippets → New Global Snippets file** and paste its contents. In a global user snippets file, entries without a `scope` are available in every language; add `"scope": "php"` to those entries if you want to restrict them to PHP.

In a PHP file, type a prefix and choose the matching snippet from the editor's suggestion list. Press **Tab** to move through placeholders. The extension declares this snippet file for the `php` language, so the extension's snippets are offered in PHP documents. In a global user snippets file, entries without an individual `scope` are available in every language.

### Suggestions and extensions

To put snippets at the top of the editor's suggestion list and enable quick suggestions in code, comments, and strings, add this to `settings.json`:

```json
{
  "editor.snippetSuggestions": "top",
  "editor.quickSuggestions": {
    "other": true,
    "comments": true,
    "strings": true
  }
}
```

These settings control suggestion order and where quick suggestions appear.

### Compatibility notes

- VS Code 1.90 or later, as declared in the extension manifest.
- Typed class constants: PHP 8.3+.
- Constructor property promotion: PHP 8.0+.
- Arrow functions: PHP 7.4+.
- `mixed` return type: PHP 8.0+.
- `never` and `void` are not interchangeable; arrow function snippets omit `void` because an arrow function must return an expression.

Other snippets use common PHP syntax, but the exact minimum PHP version can depend on the syntax you choose while editing placeholders.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for local checks, Docker, and CI instructions.

See [CHANGELOG.md](CHANGELOG.md) for release history.

## Background

This collection began as a personal set of PHP snippets in 2021 and was refined over the following months for quick typing followed by editing. It is now published as a reusable VS Code snippet pack.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
