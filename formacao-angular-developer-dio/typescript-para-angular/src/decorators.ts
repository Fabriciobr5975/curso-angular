// class decorator
function ExibirNome(target: Object) {
    console.log(target);
}

@ExibirNome
class Funcionario {
}

// class decorator com factory
function ApiVersion(version: string) {
    return (target: any) => {
        Object.assign(target.prototype, { __version: version, __name: "Fabrício" });
    }
}

function MinLength(length: number): PropertyDecorator {
  const values = new WeakMap<object, string>();

  return (target: Object, key: string | symbol) => {
    const getter = function (this: object) {
      return values.get(this);
    };

    const setter = function (this: object, value: string) {
      if (value.length < length) {
        throw new Error(`Tamanho menor do que ${length}`);
      }

      values.set(this, value);
    };

    Object.defineProperty(target, key, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true,
    });
  };
}

@ApiVersion("1.10.0")
class Api {
    @MinLength(3)
    declare name: string;

    constructor(name: string) {
        this.name = name;
    }
}

const api = new Api("produtos");
console.log(api.__version);
console.log(api.__name);
console.log(api.name);

