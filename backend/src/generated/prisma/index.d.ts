
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model EmailVerification
 * 
 */
export type EmailVerification = $Result.DefaultSelection<Prisma.$EmailVerificationPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model WishlistItem
 * 
 */
export type WishlistItem = $Result.DefaultSelection<Prisma.$WishlistItemPayload>
/**
 * Model ProductPhoto
 * 
 */
export type ProductPhoto = $Result.DefaultSelection<Prisma.$ProductPhotoPayload>
/**
 * Model ItineraryDay
 * 
 */
export type ItineraryDay = $Result.DefaultSelection<Prisma.$ItineraryDayPayload>
/**
 * Model DepartureDate
 * 
 */
export type DepartureDate = $Result.DefaultSelection<Prisma.$DepartureDatePayload>
/**
 * Model Inclusion
 * 
 */
export type Inclusion = $Result.DefaultSelection<Prisma.$InclusionPayload>
/**
 * Model State
 * 
 */
export type State = $Result.DefaultSelection<Prisma.$StatePayload>
/**
 * Model City
 * 
 */
export type City = $Result.DefaultSelection<Prisma.$CityPayload>
/**
 * Model TouristSpot
 * 
 */
export type TouristSpot = $Result.DefaultSelection<Prisma.$TouristSpotPayload>
/**
 * Model ProductState
 * 
 */
export type ProductState = $Result.DefaultSelection<Prisma.$ProductStatePayload>
/**
 * Model ProductCity
 * 
 */
export type ProductCity = $Result.DefaultSelection<Prisma.$ProductCityPayload>
/**
 * Model ProductTouristSpot
 * 
 */
export type ProductTouristSpot = $Result.DefaultSelection<Prisma.$ProductTouristSpotPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  USER: 'USER',
  ADMIN: 'ADMIN'
};

export type Role = (typeof Role)[keyof typeof Role]


export const InclusionType: {
  FOOD: 'FOOD',
  TRANSPORT: 'TRANSPORT',
  TAX: 'TAX',
  FEES: 'FEES',
  OTHER: 'OTHER'
};

export type InclusionType = (typeof InclusionType)[keyof typeof InclusionType]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type InclusionType = $Enums.InclusionType

export const InclusionType: typeof $Enums.InclusionType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.emailVerification`: Exposes CRUD operations for the **EmailVerification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmailVerifications
    * const emailVerifications = await prisma.emailVerification.findMany()
    * ```
    */
  get emailVerification(): Prisma.EmailVerificationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wishlistItem`: Exposes CRUD operations for the **WishlistItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WishlistItems
    * const wishlistItems = await prisma.wishlistItem.findMany()
    * ```
    */
  get wishlistItem(): Prisma.WishlistItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productPhoto`: Exposes CRUD operations for the **ProductPhoto** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductPhotos
    * const productPhotos = await prisma.productPhoto.findMany()
    * ```
    */
  get productPhoto(): Prisma.ProductPhotoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.itineraryDay`: Exposes CRUD operations for the **ItineraryDay** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ItineraryDays
    * const itineraryDays = await prisma.itineraryDay.findMany()
    * ```
    */
  get itineraryDay(): Prisma.ItineraryDayDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.departureDate`: Exposes CRUD operations for the **DepartureDate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DepartureDates
    * const departureDates = await prisma.departureDate.findMany()
    * ```
    */
  get departureDate(): Prisma.DepartureDateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inclusion`: Exposes CRUD operations for the **Inclusion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Inclusions
    * const inclusions = await prisma.inclusion.findMany()
    * ```
    */
  get inclusion(): Prisma.InclusionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.state`: Exposes CRUD operations for the **State** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more States
    * const states = await prisma.state.findMany()
    * ```
    */
  get state(): Prisma.StateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.city`: Exposes CRUD operations for the **City** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Cities
    * const cities = await prisma.city.findMany()
    * ```
    */
  get city(): Prisma.CityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.touristSpot`: Exposes CRUD operations for the **TouristSpot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TouristSpots
    * const touristSpots = await prisma.touristSpot.findMany()
    * ```
    */
  get touristSpot(): Prisma.TouristSpotDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productState`: Exposes CRUD operations for the **ProductState** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductStates
    * const productStates = await prisma.productState.findMany()
    * ```
    */
  get productState(): Prisma.ProductStateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productCity`: Exposes CRUD operations for the **ProductCity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductCities
    * const productCities = await prisma.productCity.findMany()
    * ```
    */
  get productCity(): Prisma.ProductCityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productTouristSpot`: Exposes CRUD operations for the **ProductTouristSpot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductTouristSpots
    * const productTouristSpots = await prisma.productTouristSpot.findMany()
    * ```
    */
  get productTouristSpot(): Prisma.ProductTouristSpotDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    EmailVerification: 'EmailVerification',
    Product: 'Product',
    WishlistItem: 'WishlistItem',
    ProductPhoto: 'ProductPhoto',
    ItineraryDay: 'ItineraryDay',
    DepartureDate: 'DepartureDate',
    Inclusion: 'Inclusion',
    State: 'State',
    City: 'City',
    TouristSpot: 'TouristSpot',
    ProductState: 'ProductState',
    ProductCity: 'ProductCity',
    ProductTouristSpot: 'ProductTouristSpot'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "emailVerification" | "product" | "wishlistItem" | "productPhoto" | "itineraryDay" | "departureDate" | "inclusion" | "state" | "city" | "touristSpot" | "productState" | "productCity" | "productTouristSpot"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      EmailVerification: {
        payload: Prisma.$EmailVerificationPayload<ExtArgs>
        fields: Prisma.EmailVerificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmailVerificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmailVerificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>
          }
          findFirst: {
            args: Prisma.EmailVerificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmailVerificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>
          }
          findMany: {
            args: Prisma.EmailVerificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>[]
          }
          create: {
            args: Prisma.EmailVerificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>
          }
          createMany: {
            args: Prisma.EmailVerificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmailVerificationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>[]
          }
          delete: {
            args: Prisma.EmailVerificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>
          }
          update: {
            args: Prisma.EmailVerificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>
          }
          deleteMany: {
            args: Prisma.EmailVerificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmailVerificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmailVerificationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>[]
          }
          upsert: {
            args: Prisma.EmailVerificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailVerificationPayload>
          }
          aggregate: {
            args: Prisma.EmailVerificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmailVerification>
          }
          groupBy: {
            args: Prisma.EmailVerificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmailVerificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmailVerificationCountArgs<ExtArgs>
            result: $Utils.Optional<EmailVerificationCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      WishlistItem: {
        payload: Prisma.$WishlistItemPayload<ExtArgs>
        fields: Prisma.WishlistItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WishlistItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WishlistItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>
          }
          findFirst: {
            args: Prisma.WishlistItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WishlistItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>
          }
          findMany: {
            args: Prisma.WishlistItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>[]
          }
          create: {
            args: Prisma.WishlistItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>
          }
          createMany: {
            args: Prisma.WishlistItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WishlistItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>[]
          }
          delete: {
            args: Prisma.WishlistItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>
          }
          update: {
            args: Prisma.WishlistItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>
          }
          deleteMany: {
            args: Prisma.WishlistItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WishlistItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WishlistItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>[]
          }
          upsert: {
            args: Prisma.WishlistItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WishlistItemPayload>
          }
          aggregate: {
            args: Prisma.WishlistItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWishlistItem>
          }
          groupBy: {
            args: Prisma.WishlistItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<WishlistItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.WishlistItemCountArgs<ExtArgs>
            result: $Utils.Optional<WishlistItemCountAggregateOutputType> | number
          }
        }
      }
      ProductPhoto: {
        payload: Prisma.$ProductPhotoPayload<ExtArgs>
        fields: Prisma.ProductPhotoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductPhotoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductPhotoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>
          }
          findFirst: {
            args: Prisma.ProductPhotoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductPhotoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>
          }
          findMany: {
            args: Prisma.ProductPhotoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>[]
          }
          create: {
            args: Prisma.ProductPhotoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>
          }
          createMany: {
            args: Prisma.ProductPhotoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductPhotoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>[]
          }
          delete: {
            args: Prisma.ProductPhotoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>
          }
          update: {
            args: Prisma.ProductPhotoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>
          }
          deleteMany: {
            args: Prisma.ProductPhotoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductPhotoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductPhotoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>[]
          }
          upsert: {
            args: Prisma.ProductPhotoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPhotoPayload>
          }
          aggregate: {
            args: Prisma.ProductPhotoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductPhoto>
          }
          groupBy: {
            args: Prisma.ProductPhotoGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductPhotoGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductPhotoCountArgs<ExtArgs>
            result: $Utils.Optional<ProductPhotoCountAggregateOutputType> | number
          }
        }
      }
      ItineraryDay: {
        payload: Prisma.$ItineraryDayPayload<ExtArgs>
        fields: Prisma.ItineraryDayFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ItineraryDayFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ItineraryDayFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>
          }
          findFirst: {
            args: Prisma.ItineraryDayFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ItineraryDayFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>
          }
          findMany: {
            args: Prisma.ItineraryDayFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>[]
          }
          create: {
            args: Prisma.ItineraryDayCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>
          }
          createMany: {
            args: Prisma.ItineraryDayCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ItineraryDayCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>[]
          }
          delete: {
            args: Prisma.ItineraryDayDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>
          }
          update: {
            args: Prisma.ItineraryDayUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>
          }
          deleteMany: {
            args: Prisma.ItineraryDayDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ItineraryDayUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ItineraryDayUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>[]
          }
          upsert: {
            args: Prisma.ItineraryDayUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItineraryDayPayload>
          }
          aggregate: {
            args: Prisma.ItineraryDayAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateItineraryDay>
          }
          groupBy: {
            args: Prisma.ItineraryDayGroupByArgs<ExtArgs>
            result: $Utils.Optional<ItineraryDayGroupByOutputType>[]
          }
          count: {
            args: Prisma.ItineraryDayCountArgs<ExtArgs>
            result: $Utils.Optional<ItineraryDayCountAggregateOutputType> | number
          }
        }
      }
      DepartureDate: {
        payload: Prisma.$DepartureDatePayload<ExtArgs>
        fields: Prisma.DepartureDateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepartureDateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepartureDateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>
          }
          findFirst: {
            args: Prisma.DepartureDateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepartureDateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>
          }
          findMany: {
            args: Prisma.DepartureDateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>[]
          }
          create: {
            args: Prisma.DepartureDateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>
          }
          createMany: {
            args: Prisma.DepartureDateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepartureDateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>[]
          }
          delete: {
            args: Prisma.DepartureDateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>
          }
          update: {
            args: Prisma.DepartureDateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>
          }
          deleteMany: {
            args: Prisma.DepartureDateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepartureDateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepartureDateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>[]
          }
          upsert: {
            args: Prisma.DepartureDateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartureDatePayload>
          }
          aggregate: {
            args: Prisma.DepartureDateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepartureDate>
          }
          groupBy: {
            args: Prisma.DepartureDateGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepartureDateGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepartureDateCountArgs<ExtArgs>
            result: $Utils.Optional<DepartureDateCountAggregateOutputType> | number
          }
        }
      }
      Inclusion: {
        payload: Prisma.$InclusionPayload<ExtArgs>
        fields: Prisma.InclusionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InclusionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InclusionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>
          }
          findFirst: {
            args: Prisma.InclusionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InclusionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>
          }
          findMany: {
            args: Prisma.InclusionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>[]
          }
          create: {
            args: Prisma.InclusionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>
          }
          createMany: {
            args: Prisma.InclusionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InclusionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>[]
          }
          delete: {
            args: Prisma.InclusionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>
          }
          update: {
            args: Prisma.InclusionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>
          }
          deleteMany: {
            args: Prisma.InclusionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InclusionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InclusionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>[]
          }
          upsert: {
            args: Prisma.InclusionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InclusionPayload>
          }
          aggregate: {
            args: Prisma.InclusionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInclusion>
          }
          groupBy: {
            args: Prisma.InclusionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InclusionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InclusionCountArgs<ExtArgs>
            result: $Utils.Optional<InclusionCountAggregateOutputType> | number
          }
        }
      }
      State: {
        payload: Prisma.$StatePayload<ExtArgs>
        fields: Prisma.StateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>
          }
          findFirst: {
            args: Prisma.StateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>
          }
          findMany: {
            args: Prisma.StateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>[]
          }
          create: {
            args: Prisma.StateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>
          }
          createMany: {
            args: Prisma.StateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>[]
          }
          delete: {
            args: Prisma.StateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>
          }
          update: {
            args: Prisma.StateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>
          }
          deleteMany: {
            args: Prisma.StateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>[]
          }
          upsert: {
            args: Prisma.StateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StatePayload>
          }
          aggregate: {
            args: Prisma.StateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateState>
          }
          groupBy: {
            args: Prisma.StateGroupByArgs<ExtArgs>
            result: $Utils.Optional<StateGroupByOutputType>[]
          }
          count: {
            args: Prisma.StateCountArgs<ExtArgs>
            result: $Utils.Optional<StateCountAggregateOutputType> | number
          }
        }
      }
      City: {
        payload: Prisma.$CityPayload<ExtArgs>
        fields: Prisma.CityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          findFirst: {
            args: Prisma.CityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          findMany: {
            args: Prisma.CityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>[]
          }
          create: {
            args: Prisma.CityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          createMany: {
            args: Prisma.CityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>[]
          }
          delete: {
            args: Prisma.CityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          update: {
            args: Prisma.CityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          deleteMany: {
            args: Prisma.CityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>[]
          }
          upsert: {
            args: Prisma.CityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          aggregate: {
            args: Prisma.CityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCity>
          }
          groupBy: {
            args: Prisma.CityGroupByArgs<ExtArgs>
            result: $Utils.Optional<CityGroupByOutputType>[]
          }
          count: {
            args: Prisma.CityCountArgs<ExtArgs>
            result: $Utils.Optional<CityCountAggregateOutputType> | number
          }
        }
      }
      TouristSpot: {
        payload: Prisma.$TouristSpotPayload<ExtArgs>
        fields: Prisma.TouristSpotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TouristSpotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TouristSpotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>
          }
          findFirst: {
            args: Prisma.TouristSpotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TouristSpotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>
          }
          findMany: {
            args: Prisma.TouristSpotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>[]
          }
          create: {
            args: Prisma.TouristSpotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>
          }
          createMany: {
            args: Prisma.TouristSpotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TouristSpotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>[]
          }
          delete: {
            args: Prisma.TouristSpotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>
          }
          update: {
            args: Prisma.TouristSpotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>
          }
          deleteMany: {
            args: Prisma.TouristSpotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TouristSpotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TouristSpotUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>[]
          }
          upsert: {
            args: Prisma.TouristSpotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TouristSpotPayload>
          }
          aggregate: {
            args: Prisma.TouristSpotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTouristSpot>
          }
          groupBy: {
            args: Prisma.TouristSpotGroupByArgs<ExtArgs>
            result: $Utils.Optional<TouristSpotGroupByOutputType>[]
          }
          count: {
            args: Prisma.TouristSpotCountArgs<ExtArgs>
            result: $Utils.Optional<TouristSpotCountAggregateOutputType> | number
          }
        }
      }
      ProductState: {
        payload: Prisma.$ProductStatePayload<ExtArgs>
        fields: Prisma.ProductStateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductStateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductStateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>
          }
          findFirst: {
            args: Prisma.ProductStateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductStateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>
          }
          findMany: {
            args: Prisma.ProductStateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>[]
          }
          create: {
            args: Prisma.ProductStateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>
          }
          createMany: {
            args: Prisma.ProductStateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductStateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>[]
          }
          delete: {
            args: Prisma.ProductStateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>
          }
          update: {
            args: Prisma.ProductStateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>
          }
          deleteMany: {
            args: Prisma.ProductStateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductStateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductStateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>[]
          }
          upsert: {
            args: Prisma.ProductStateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductStatePayload>
          }
          aggregate: {
            args: Prisma.ProductStateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductState>
          }
          groupBy: {
            args: Prisma.ProductStateGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductStateGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductStateCountArgs<ExtArgs>
            result: $Utils.Optional<ProductStateCountAggregateOutputType> | number
          }
        }
      }
      ProductCity: {
        payload: Prisma.$ProductCityPayload<ExtArgs>
        fields: Prisma.ProductCityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductCityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductCityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>
          }
          findFirst: {
            args: Prisma.ProductCityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductCityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>
          }
          findMany: {
            args: Prisma.ProductCityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>[]
          }
          create: {
            args: Prisma.ProductCityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>
          }
          createMany: {
            args: Prisma.ProductCityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>[]
          }
          delete: {
            args: Prisma.ProductCityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>
          }
          update: {
            args: Prisma.ProductCityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>
          }
          deleteMany: {
            args: Prisma.ProductCityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductCityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductCityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>[]
          }
          upsert: {
            args: Prisma.ProductCityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductCityPayload>
          }
          aggregate: {
            args: Prisma.ProductCityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductCity>
          }
          groupBy: {
            args: Prisma.ProductCityGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductCityGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCityCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCityCountAggregateOutputType> | number
          }
        }
      }
      ProductTouristSpot: {
        payload: Prisma.$ProductTouristSpotPayload<ExtArgs>
        fields: Prisma.ProductTouristSpotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductTouristSpotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductTouristSpotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>
          }
          findFirst: {
            args: Prisma.ProductTouristSpotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductTouristSpotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>
          }
          findMany: {
            args: Prisma.ProductTouristSpotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>[]
          }
          create: {
            args: Prisma.ProductTouristSpotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>
          }
          createMany: {
            args: Prisma.ProductTouristSpotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductTouristSpotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>[]
          }
          delete: {
            args: Prisma.ProductTouristSpotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>
          }
          update: {
            args: Prisma.ProductTouristSpotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>
          }
          deleteMany: {
            args: Prisma.ProductTouristSpotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductTouristSpotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductTouristSpotUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>[]
          }
          upsert: {
            args: Prisma.ProductTouristSpotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTouristSpotPayload>
          }
          aggregate: {
            args: Prisma.ProductTouristSpotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductTouristSpot>
          }
          groupBy: {
            args: Prisma.ProductTouristSpotGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductTouristSpotGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductTouristSpotCountArgs<ExtArgs>
            result: $Utils.Optional<ProductTouristSpotCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    emailVerification?: EmailVerificationOmit
    product?: ProductOmit
    wishlistItem?: WishlistItemOmit
    productPhoto?: ProductPhotoOmit
    itineraryDay?: ItineraryDayOmit
    departureDate?: DepartureDateOmit
    inclusion?: InclusionOmit
    state?: StateOmit
    city?: CityOmit
    touristSpot?: TouristSpotOmit
    productState?: ProductStateOmit
    productCity?: ProductCityOmit
    productTouristSpot?: ProductTouristSpotOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    wishlist: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    wishlist?: boolean | UserCountOutputTypeCountWishlistArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountWishlistArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WishlistItemWhereInput
  }


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    itineraryDays: number
    departures: number
    inclusions: number
    states: number
    cities: number
    touristSpots: number
    wishlistedBy: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    itineraryDays?: boolean | ProductCountOutputTypeCountItineraryDaysArgs
    departures?: boolean | ProductCountOutputTypeCountDeparturesArgs
    inclusions?: boolean | ProductCountOutputTypeCountInclusionsArgs
    states?: boolean | ProductCountOutputTypeCountStatesArgs
    cities?: boolean | ProductCountOutputTypeCountCitiesArgs
    touristSpots?: boolean | ProductCountOutputTypeCountTouristSpotsArgs
    wishlistedBy?: boolean | ProductCountOutputTypeCountWishlistedByArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountItineraryDaysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItineraryDayWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountDeparturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartureDateWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountInclusionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InclusionWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductStateWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountCitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductCityWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountTouristSpotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductTouristSpotWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountWishlistedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WishlistItemWhereInput
  }


  /**
   * Count Type StateCountOutputType
   */

  export type StateCountOutputType = {
    cities: number
    products: number
  }

  export type StateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cities?: boolean | StateCountOutputTypeCountCitiesArgs
    products?: boolean | StateCountOutputTypeCountProductsArgs
  }

  // Custom InputTypes
  /**
   * StateCountOutputType without action
   */
  export type StateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StateCountOutputType
     */
    select?: StateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StateCountOutputType without action
   */
  export type StateCountOutputTypeCountCitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CityWhereInput
  }

  /**
   * StateCountOutputType without action
   */
  export type StateCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductStateWhereInput
  }


  /**
   * Count Type CityCountOutputType
   */

  export type CityCountOutputType = {
    spots: number
    products: number
  }

  export type CityCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    spots?: boolean | CityCountOutputTypeCountSpotsArgs
    products?: boolean | CityCountOutputTypeCountProductsArgs
  }

  // Custom InputTypes
  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CityCountOutputType
     */
    select?: CityCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeCountSpotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TouristSpotWhereInput
  }

  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductCityWhereInput
  }


  /**
   * Count Type TouristSpotCountOutputType
   */

  export type TouristSpotCountOutputType = {
    products: number
  }

  export type TouristSpotCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    products?: boolean | TouristSpotCountOutputTypeCountProductsArgs
  }

  // Custom InputTypes
  /**
   * TouristSpotCountOutputType without action
   */
  export type TouristSpotCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpotCountOutputType
     */
    select?: TouristSpotCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TouristSpotCountOutputType without action
   */
  export type TouristSpotCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductTouristSpotWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    firstName: string | null
    lastName: string | null
    password: string | null
    googleId: string | null
    avatar: string | null
    is_verified: boolean | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    firstName: string | null
    lastName: string | null
    password: string | null
    googleId: string | null
    avatar: string | null
    is_verified: boolean | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    firstName: number
    lastName: number
    password: number
    googleId: number
    avatar: number
    is_verified: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    firstName?: true
    lastName?: true
    password?: true
    googleId?: true
    avatar?: true
    is_verified?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    firstName?: true
    lastName?: true
    password?: true
    googleId?: true
    avatar?: true
    is_verified?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    firstName?: true
    lastName?: true
    password?: true
    googleId?: true
    avatar?: true
    is_verified?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    firstName: string | null
    lastName: string | null
    password: string | null
    googleId: string | null
    avatar: string | null
    is_verified: boolean
    role: $Enums.Role
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    firstName?: boolean
    lastName?: boolean
    password?: boolean
    googleId?: boolean
    avatar?: boolean
    is_verified?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    wishlist?: boolean | User$wishlistArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    firstName?: boolean
    lastName?: boolean
    password?: boolean
    googleId?: boolean
    avatar?: boolean
    is_verified?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    firstName?: boolean
    lastName?: boolean
    password?: boolean
    googleId?: boolean
    avatar?: boolean
    is_verified?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    firstName?: boolean
    lastName?: boolean
    password?: boolean
    googleId?: boolean
    avatar?: boolean
    is_verified?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "firstName" | "lastName" | "password" | "googleId" | "avatar" | "is_verified" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    wishlist?: boolean | User$wishlistArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      wishlist: Prisma.$WishlistItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      firstName: string | null
      lastName: string | null
      password: string | null
      googleId: string | null
      avatar: string | null
      is_verified: boolean
      role: $Enums.Role
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    wishlist<T extends User$wishlistArgs<ExtArgs> = {}>(args?: Subset<T, User$wishlistArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly firstName: FieldRef<"User", 'String'>
    readonly lastName: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly googleId: FieldRef<"User", 'String'>
    readonly avatar: FieldRef<"User", 'String'>
    readonly is_verified: FieldRef<"User", 'Boolean'>
    readonly role: FieldRef<"User", 'Role'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.wishlist
   */
  export type User$wishlistArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    where?: WishlistItemWhereInput
    orderBy?: WishlistItemOrderByWithRelationInput | WishlistItemOrderByWithRelationInput[]
    cursor?: WishlistItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WishlistItemScalarFieldEnum | WishlistItemScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model EmailVerification
   */

  export type AggregateEmailVerification = {
    _count: EmailVerificationCountAggregateOutputType | null
    _avg: EmailVerificationAvgAggregateOutputType | null
    _sum: EmailVerificationSumAggregateOutputType | null
    _min: EmailVerificationMinAggregateOutputType | null
    _max: EmailVerificationMaxAggregateOutputType | null
  }

  export type EmailVerificationAvgAggregateOutputType = {
    attempts: number | null
    max_attempts: number | null
  }

  export type EmailVerificationSumAggregateOutputType = {
    attempts: number | null
    max_attempts: number | null
  }

  export type EmailVerificationMinAggregateOutputType = {
    id: string | null
    email: string | null
    otp_hash: string | null
    attempts: number | null
    max_attempts: number | null
    expires_at: Date | null
    created_at: Date | null
  }

  export type EmailVerificationMaxAggregateOutputType = {
    id: string | null
    email: string | null
    otp_hash: string | null
    attempts: number | null
    max_attempts: number | null
    expires_at: Date | null
    created_at: Date | null
  }

  export type EmailVerificationCountAggregateOutputType = {
    id: number
    email: number
    otp_hash: number
    attempts: number
    max_attempts: number
    expires_at: number
    created_at: number
    _all: number
  }


  export type EmailVerificationAvgAggregateInputType = {
    attempts?: true
    max_attempts?: true
  }

  export type EmailVerificationSumAggregateInputType = {
    attempts?: true
    max_attempts?: true
  }

  export type EmailVerificationMinAggregateInputType = {
    id?: true
    email?: true
    otp_hash?: true
    attempts?: true
    max_attempts?: true
    expires_at?: true
    created_at?: true
  }

  export type EmailVerificationMaxAggregateInputType = {
    id?: true
    email?: true
    otp_hash?: true
    attempts?: true
    max_attempts?: true
    expires_at?: true
    created_at?: true
  }

  export type EmailVerificationCountAggregateInputType = {
    id?: true
    email?: true
    otp_hash?: true
    attempts?: true
    max_attempts?: true
    expires_at?: true
    created_at?: true
    _all?: true
  }

  export type EmailVerificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailVerification to aggregate.
     */
    where?: EmailVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmailVerifications to fetch.
     */
    orderBy?: EmailVerificationOrderByWithRelationInput | EmailVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EmailVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmailVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmailVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EmailVerifications
    **/
    _count?: true | EmailVerificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EmailVerificationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EmailVerificationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmailVerificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmailVerificationMaxAggregateInputType
  }

  export type GetEmailVerificationAggregateType<T extends EmailVerificationAggregateArgs> = {
        [P in keyof T & keyof AggregateEmailVerification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmailVerification[P]>
      : GetScalarType<T[P], AggregateEmailVerification[P]>
  }




  export type EmailVerificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailVerificationWhereInput
    orderBy?: EmailVerificationOrderByWithAggregationInput | EmailVerificationOrderByWithAggregationInput[]
    by: EmailVerificationScalarFieldEnum[] | EmailVerificationScalarFieldEnum
    having?: EmailVerificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmailVerificationCountAggregateInputType | true
    _avg?: EmailVerificationAvgAggregateInputType
    _sum?: EmailVerificationSumAggregateInputType
    _min?: EmailVerificationMinAggregateInputType
    _max?: EmailVerificationMaxAggregateInputType
  }

  export type EmailVerificationGroupByOutputType = {
    id: string
    email: string
    otp_hash: string
    attempts: number
    max_attempts: number
    expires_at: Date
    created_at: Date
    _count: EmailVerificationCountAggregateOutputType | null
    _avg: EmailVerificationAvgAggregateOutputType | null
    _sum: EmailVerificationSumAggregateOutputType | null
    _min: EmailVerificationMinAggregateOutputType | null
    _max: EmailVerificationMaxAggregateOutputType | null
  }

  type GetEmailVerificationGroupByPayload<T extends EmailVerificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmailVerificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmailVerificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmailVerificationGroupByOutputType[P]>
            : GetScalarType<T[P], EmailVerificationGroupByOutputType[P]>
        }
      >
    >


  export type EmailVerificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    otp_hash?: boolean
    attempts?: boolean
    max_attempts?: boolean
    expires_at?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["emailVerification"]>

  export type EmailVerificationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    otp_hash?: boolean
    attempts?: boolean
    max_attempts?: boolean
    expires_at?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["emailVerification"]>

  export type EmailVerificationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    otp_hash?: boolean
    attempts?: boolean
    max_attempts?: boolean
    expires_at?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["emailVerification"]>

  export type EmailVerificationSelectScalar = {
    id?: boolean
    email?: boolean
    otp_hash?: boolean
    attempts?: boolean
    max_attempts?: boolean
    expires_at?: boolean
    created_at?: boolean
  }

  export type EmailVerificationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "otp_hash" | "attempts" | "max_attempts" | "expires_at" | "created_at", ExtArgs["result"]["emailVerification"]>

  export type $EmailVerificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmailVerification"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      otp_hash: string
      attempts: number
      max_attempts: number
      expires_at: Date
      created_at: Date
    }, ExtArgs["result"]["emailVerification"]>
    composites: {}
  }

  type EmailVerificationGetPayload<S extends boolean | null | undefined | EmailVerificationDefaultArgs> = $Result.GetResult<Prisma.$EmailVerificationPayload, S>

  type EmailVerificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmailVerificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmailVerificationCountAggregateInputType | true
    }

  export interface EmailVerificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmailVerification'], meta: { name: 'EmailVerification' } }
    /**
     * Find zero or one EmailVerification that matches the filter.
     * @param {EmailVerificationFindUniqueArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmailVerificationFindUniqueArgs>(args: SelectSubset<T, EmailVerificationFindUniqueArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmailVerification that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmailVerificationFindUniqueOrThrowArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmailVerificationFindUniqueOrThrowArgs>(args: SelectSubset<T, EmailVerificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailVerification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationFindFirstArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmailVerificationFindFirstArgs>(args?: SelectSubset<T, EmailVerificationFindFirstArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailVerification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationFindFirstOrThrowArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmailVerificationFindFirstOrThrowArgs>(args?: SelectSubset<T, EmailVerificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmailVerifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmailVerifications
     * const emailVerifications = await prisma.emailVerification.findMany()
     * 
     * // Get first 10 EmailVerifications
     * const emailVerifications = await prisma.emailVerification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const emailVerificationWithIdOnly = await prisma.emailVerification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EmailVerificationFindManyArgs>(args?: SelectSubset<T, EmailVerificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmailVerification.
     * @param {EmailVerificationCreateArgs} args - Arguments to create a EmailVerification.
     * @example
     * // Create one EmailVerification
     * const EmailVerification = await prisma.emailVerification.create({
     *   data: {
     *     // ... data to create a EmailVerification
     *   }
     * })
     * 
     */
    create<T extends EmailVerificationCreateArgs>(args: SelectSubset<T, EmailVerificationCreateArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmailVerifications.
     * @param {EmailVerificationCreateManyArgs} args - Arguments to create many EmailVerifications.
     * @example
     * // Create many EmailVerifications
     * const emailVerification = await prisma.emailVerification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EmailVerificationCreateManyArgs>(args?: SelectSubset<T, EmailVerificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmailVerifications and returns the data saved in the database.
     * @param {EmailVerificationCreateManyAndReturnArgs} args - Arguments to create many EmailVerifications.
     * @example
     * // Create many EmailVerifications
     * const emailVerification = await prisma.emailVerification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EmailVerifications and only return the `id`
     * const emailVerificationWithIdOnly = await prisma.emailVerification.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EmailVerificationCreateManyAndReturnArgs>(args?: SelectSubset<T, EmailVerificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmailVerification.
     * @param {EmailVerificationDeleteArgs} args - Arguments to delete one EmailVerification.
     * @example
     * // Delete one EmailVerification
     * const EmailVerification = await prisma.emailVerification.delete({
     *   where: {
     *     // ... filter to delete one EmailVerification
     *   }
     * })
     * 
     */
    delete<T extends EmailVerificationDeleteArgs>(args: SelectSubset<T, EmailVerificationDeleteArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmailVerification.
     * @param {EmailVerificationUpdateArgs} args - Arguments to update one EmailVerification.
     * @example
     * // Update one EmailVerification
     * const emailVerification = await prisma.emailVerification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EmailVerificationUpdateArgs>(args: SelectSubset<T, EmailVerificationUpdateArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmailVerifications.
     * @param {EmailVerificationDeleteManyArgs} args - Arguments to filter EmailVerifications to delete.
     * @example
     * // Delete a few EmailVerifications
     * const { count } = await prisma.emailVerification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EmailVerificationDeleteManyArgs>(args?: SelectSubset<T, EmailVerificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailVerifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmailVerifications
     * const emailVerification = await prisma.emailVerification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EmailVerificationUpdateManyArgs>(args: SelectSubset<T, EmailVerificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailVerifications and returns the data updated in the database.
     * @param {EmailVerificationUpdateManyAndReturnArgs} args - Arguments to update many EmailVerifications.
     * @example
     * // Update many EmailVerifications
     * const emailVerification = await prisma.emailVerification.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EmailVerifications and only return the `id`
     * const emailVerificationWithIdOnly = await prisma.emailVerification.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EmailVerificationUpdateManyAndReturnArgs>(args: SelectSubset<T, EmailVerificationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmailVerification.
     * @param {EmailVerificationUpsertArgs} args - Arguments to update or create a EmailVerification.
     * @example
     * // Update or create a EmailVerification
     * const emailVerification = await prisma.emailVerification.upsert({
     *   create: {
     *     // ... data to create a EmailVerification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmailVerification we want to update
     *   }
     * })
     */
    upsert<T extends EmailVerificationUpsertArgs>(args: SelectSubset<T, EmailVerificationUpsertArgs<ExtArgs>>): Prisma__EmailVerificationClient<$Result.GetResult<Prisma.$EmailVerificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmailVerifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationCountArgs} args - Arguments to filter EmailVerifications to count.
     * @example
     * // Count the number of EmailVerifications
     * const count = await prisma.emailVerification.count({
     *   where: {
     *     // ... the filter for the EmailVerifications we want to count
     *   }
     * })
    **/
    count<T extends EmailVerificationCountArgs>(
      args?: Subset<T, EmailVerificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmailVerificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmailVerification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmailVerificationAggregateArgs>(args: Subset<T, EmailVerificationAggregateArgs>): Prisma.PrismaPromise<GetEmailVerificationAggregateType<T>>

    /**
     * Group by EmailVerification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EmailVerificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmailVerificationGroupByArgs['orderBy'] }
        : { orderBy?: EmailVerificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmailVerificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmailVerificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmailVerification model
   */
  readonly fields: EmailVerificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmailVerification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmailVerificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmailVerification model
   */
  interface EmailVerificationFieldRefs {
    readonly id: FieldRef<"EmailVerification", 'String'>
    readonly email: FieldRef<"EmailVerification", 'String'>
    readonly otp_hash: FieldRef<"EmailVerification", 'String'>
    readonly attempts: FieldRef<"EmailVerification", 'Int'>
    readonly max_attempts: FieldRef<"EmailVerification", 'Int'>
    readonly expires_at: FieldRef<"EmailVerification", 'DateTime'>
    readonly created_at: FieldRef<"EmailVerification", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * EmailVerification findUnique
   */
  export type EmailVerificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * Filter, which EmailVerification to fetch.
     */
    where: EmailVerificationWhereUniqueInput
  }

  /**
   * EmailVerification findUniqueOrThrow
   */
  export type EmailVerificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * Filter, which EmailVerification to fetch.
     */
    where: EmailVerificationWhereUniqueInput
  }

  /**
   * EmailVerification findFirst
   */
  export type EmailVerificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * Filter, which EmailVerification to fetch.
     */
    where?: EmailVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmailVerifications to fetch.
     */
    orderBy?: EmailVerificationOrderByWithRelationInput | EmailVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmailVerifications.
     */
    cursor?: EmailVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmailVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmailVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmailVerifications.
     */
    distinct?: EmailVerificationScalarFieldEnum | EmailVerificationScalarFieldEnum[]
  }

  /**
   * EmailVerification findFirstOrThrow
   */
  export type EmailVerificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * Filter, which EmailVerification to fetch.
     */
    where?: EmailVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmailVerifications to fetch.
     */
    orderBy?: EmailVerificationOrderByWithRelationInput | EmailVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmailVerifications.
     */
    cursor?: EmailVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmailVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmailVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmailVerifications.
     */
    distinct?: EmailVerificationScalarFieldEnum | EmailVerificationScalarFieldEnum[]
  }

  /**
   * EmailVerification findMany
   */
  export type EmailVerificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * Filter, which EmailVerifications to fetch.
     */
    where?: EmailVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmailVerifications to fetch.
     */
    orderBy?: EmailVerificationOrderByWithRelationInput | EmailVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EmailVerifications.
     */
    cursor?: EmailVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmailVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmailVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmailVerifications.
     */
    distinct?: EmailVerificationScalarFieldEnum | EmailVerificationScalarFieldEnum[]
  }

  /**
   * EmailVerification create
   */
  export type EmailVerificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * The data needed to create a EmailVerification.
     */
    data: XOR<EmailVerificationCreateInput, EmailVerificationUncheckedCreateInput>
  }

  /**
   * EmailVerification createMany
   */
  export type EmailVerificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmailVerifications.
     */
    data: EmailVerificationCreateManyInput | EmailVerificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmailVerification createManyAndReturn
   */
  export type EmailVerificationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * The data used to create many EmailVerifications.
     */
    data: EmailVerificationCreateManyInput | EmailVerificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmailVerification update
   */
  export type EmailVerificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * The data needed to update a EmailVerification.
     */
    data: XOR<EmailVerificationUpdateInput, EmailVerificationUncheckedUpdateInput>
    /**
     * Choose, which EmailVerification to update.
     */
    where: EmailVerificationWhereUniqueInput
  }

  /**
   * EmailVerification updateMany
   */
  export type EmailVerificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmailVerifications.
     */
    data: XOR<EmailVerificationUpdateManyMutationInput, EmailVerificationUncheckedUpdateManyInput>
    /**
     * Filter which EmailVerifications to update
     */
    where?: EmailVerificationWhereInput
    /**
     * Limit how many EmailVerifications to update.
     */
    limit?: number
  }

  /**
   * EmailVerification updateManyAndReturn
   */
  export type EmailVerificationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * The data used to update EmailVerifications.
     */
    data: XOR<EmailVerificationUpdateManyMutationInput, EmailVerificationUncheckedUpdateManyInput>
    /**
     * Filter which EmailVerifications to update
     */
    where?: EmailVerificationWhereInput
    /**
     * Limit how many EmailVerifications to update.
     */
    limit?: number
  }

  /**
   * EmailVerification upsert
   */
  export type EmailVerificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * The filter to search for the EmailVerification to update in case it exists.
     */
    where: EmailVerificationWhereUniqueInput
    /**
     * In case the EmailVerification found by the `where` argument doesn't exist, create a new EmailVerification with this data.
     */
    create: XOR<EmailVerificationCreateInput, EmailVerificationUncheckedCreateInput>
    /**
     * In case the EmailVerification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmailVerificationUpdateInput, EmailVerificationUncheckedUpdateInput>
  }

  /**
   * EmailVerification delete
   */
  export type EmailVerificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
    /**
     * Filter which EmailVerification to delete.
     */
    where: EmailVerificationWhereUniqueInput
  }

  /**
   * EmailVerification deleteMany
   */
  export type EmailVerificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailVerifications to delete
     */
    where?: EmailVerificationWhereInput
    /**
     * Limit how many EmailVerifications to delete.
     */
    limit?: number
  }

  /**
   * EmailVerification without action
   */
  export type EmailVerificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailVerification
     */
    select?: EmailVerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailVerification
     */
    omit?: EmailVerificationOmit<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    durationDays: number | null
    packagePrice: Decimal | null
    offerPrice: Decimal | null
  }

  export type ProductSumAggregateOutputType = {
    durationDays: number | null
    packagePrice: Decimal | null
    offerPrice: Decimal | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    title: string | null
    subtitle: string | null
    description: string | null
    heroImage: string | null
    durationDays: number | null
    packagePrice: Decimal | null
    offerPrice: Decimal | null
    isQuickGetaway: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    title: string | null
    subtitle: string | null
    description: string | null
    heroImage: string | null
    durationDays: number | null
    packagePrice: Decimal | null
    offerPrice: Decimal | null
    isQuickGetaway: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    title: number
    subtitle: number
    description: number
    heroImage: number
    durationDays: number
    packagePrice: number
    offerPrice: number
    isQuickGetaway: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    durationDays?: true
    packagePrice?: true
    offerPrice?: true
  }

  export type ProductSumAggregateInputType = {
    durationDays?: true
    packagePrice?: true
    offerPrice?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    title?: true
    subtitle?: true
    description?: true
    heroImage?: true
    durationDays?: true
    packagePrice?: true
    offerPrice?: true
    isQuickGetaway?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    title?: true
    subtitle?: true
    description?: true
    heroImage?: true
    durationDays?: true
    packagePrice?: true
    offerPrice?: true
    isQuickGetaway?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    title?: true
    subtitle?: true
    description?: true
    heroImage?: true
    durationDays?: true
    packagePrice?: true
    offerPrice?: true
    isQuickGetaway?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    title: string
    subtitle: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal
    offerPrice: Decimal | null
    isQuickGetaway: boolean
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    subtitle?: boolean
    description?: boolean
    heroImage?: boolean
    durationDays?: boolean
    packagePrice?: boolean
    offerPrice?: boolean
    isQuickGetaway?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    itineraryDays?: boolean | Product$itineraryDaysArgs<ExtArgs>
    departures?: boolean | Product$departuresArgs<ExtArgs>
    inclusions?: boolean | Product$inclusionsArgs<ExtArgs>
    gallery?: boolean | Product$galleryArgs<ExtArgs>
    states?: boolean | Product$statesArgs<ExtArgs>
    cities?: boolean | Product$citiesArgs<ExtArgs>
    touristSpots?: boolean | Product$touristSpotsArgs<ExtArgs>
    wishlistedBy?: boolean | Product$wishlistedByArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    subtitle?: boolean
    description?: boolean
    heroImage?: boolean
    durationDays?: boolean
    packagePrice?: boolean
    offerPrice?: boolean
    isQuickGetaway?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    subtitle?: boolean
    description?: boolean
    heroImage?: boolean
    durationDays?: boolean
    packagePrice?: boolean
    offerPrice?: boolean
    isQuickGetaway?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    title?: boolean
    subtitle?: boolean
    description?: boolean
    heroImage?: boolean
    durationDays?: boolean
    packagePrice?: boolean
    offerPrice?: boolean
    isQuickGetaway?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "subtitle" | "description" | "heroImage" | "durationDays" | "packagePrice" | "offerPrice" | "isQuickGetaway" | "createdAt" | "updatedAt", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    itineraryDays?: boolean | Product$itineraryDaysArgs<ExtArgs>
    departures?: boolean | Product$departuresArgs<ExtArgs>
    inclusions?: boolean | Product$inclusionsArgs<ExtArgs>
    gallery?: boolean | Product$galleryArgs<ExtArgs>
    states?: boolean | Product$statesArgs<ExtArgs>
    cities?: boolean | Product$citiesArgs<ExtArgs>
    touristSpots?: boolean | Product$touristSpotsArgs<ExtArgs>
    wishlistedBy?: boolean | Product$wishlistedByArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      itineraryDays: Prisma.$ItineraryDayPayload<ExtArgs>[]
      departures: Prisma.$DepartureDatePayload<ExtArgs>[]
      inclusions: Prisma.$InclusionPayload<ExtArgs>[]
      gallery: Prisma.$ProductPhotoPayload<ExtArgs> | null
      states: Prisma.$ProductStatePayload<ExtArgs>[]
      cities: Prisma.$ProductCityPayload<ExtArgs>[]
      touristSpots: Prisma.$ProductTouristSpotPayload<ExtArgs>[]
      wishlistedBy: Prisma.$WishlistItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      subtitle: string | null
      description: string
      heroImage: string
      durationDays: number
      packagePrice: Prisma.Decimal
      offerPrice: Prisma.Decimal | null
      isQuickGetaway: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    itineraryDays<T extends Product$itineraryDaysArgs<ExtArgs> = {}>(args?: Subset<T, Product$itineraryDaysArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    departures<T extends Product$departuresArgs<ExtArgs> = {}>(args?: Subset<T, Product$departuresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    inclusions<T extends Product$inclusionsArgs<ExtArgs> = {}>(args?: Subset<T, Product$inclusionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    gallery<T extends Product$galleryArgs<ExtArgs> = {}>(args?: Subset<T, Product$galleryArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    states<T extends Product$statesArgs<ExtArgs> = {}>(args?: Subset<T, Product$statesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cities<T extends Product$citiesArgs<ExtArgs> = {}>(args?: Subset<T, Product$citiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    touristSpots<T extends Product$touristSpotsArgs<ExtArgs> = {}>(args?: Subset<T, Product$touristSpotsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    wishlistedBy<T extends Product$wishlistedByArgs<ExtArgs> = {}>(args?: Subset<T, Product$wishlistedByArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'String'>
    readonly title: FieldRef<"Product", 'String'>
    readonly subtitle: FieldRef<"Product", 'String'>
    readonly description: FieldRef<"Product", 'String'>
    readonly heroImage: FieldRef<"Product", 'String'>
    readonly durationDays: FieldRef<"Product", 'Int'>
    readonly packagePrice: FieldRef<"Product", 'Decimal'>
    readonly offerPrice: FieldRef<"Product", 'Decimal'>
    readonly isQuickGetaway: FieldRef<"Product", 'Boolean'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product.itineraryDays
   */
  export type Product$itineraryDaysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    where?: ItineraryDayWhereInput
    orderBy?: ItineraryDayOrderByWithRelationInput | ItineraryDayOrderByWithRelationInput[]
    cursor?: ItineraryDayWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ItineraryDayScalarFieldEnum | ItineraryDayScalarFieldEnum[]
  }

  /**
   * Product.departures
   */
  export type Product$departuresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    where?: DepartureDateWhereInput
    orderBy?: DepartureDateOrderByWithRelationInput | DepartureDateOrderByWithRelationInput[]
    cursor?: DepartureDateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DepartureDateScalarFieldEnum | DepartureDateScalarFieldEnum[]
  }

  /**
   * Product.inclusions
   */
  export type Product$inclusionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    where?: InclusionWhereInput
    orderBy?: InclusionOrderByWithRelationInput | InclusionOrderByWithRelationInput[]
    cursor?: InclusionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InclusionScalarFieldEnum | InclusionScalarFieldEnum[]
  }

  /**
   * Product.gallery
   */
  export type Product$galleryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    where?: ProductPhotoWhereInput
  }

  /**
   * Product.states
   */
  export type Product$statesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    where?: ProductStateWhereInput
    orderBy?: ProductStateOrderByWithRelationInput | ProductStateOrderByWithRelationInput[]
    cursor?: ProductStateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductStateScalarFieldEnum | ProductStateScalarFieldEnum[]
  }

  /**
   * Product.cities
   */
  export type Product$citiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    where?: ProductCityWhereInput
    orderBy?: ProductCityOrderByWithRelationInput | ProductCityOrderByWithRelationInput[]
    cursor?: ProductCityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductCityScalarFieldEnum | ProductCityScalarFieldEnum[]
  }

  /**
   * Product.touristSpots
   */
  export type Product$touristSpotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    where?: ProductTouristSpotWhereInput
    orderBy?: ProductTouristSpotOrderByWithRelationInput | ProductTouristSpotOrderByWithRelationInput[]
    cursor?: ProductTouristSpotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductTouristSpotScalarFieldEnum | ProductTouristSpotScalarFieldEnum[]
  }

  /**
   * Product.wishlistedBy
   */
  export type Product$wishlistedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    where?: WishlistItemWhereInput
    orderBy?: WishlistItemOrderByWithRelationInput | WishlistItemOrderByWithRelationInput[]
    cursor?: WishlistItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WishlistItemScalarFieldEnum | WishlistItemScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model WishlistItem
   */

  export type AggregateWishlistItem = {
    _count: WishlistItemCountAggregateOutputType | null
    _min: WishlistItemMinAggregateOutputType | null
    _max: WishlistItemMaxAggregateOutputType | null
  }

  export type WishlistItemMinAggregateOutputType = {
    userId: string | null
    productId: string | null
    createdAt: Date | null
  }

  export type WishlistItemMaxAggregateOutputType = {
    userId: string | null
    productId: string | null
    createdAt: Date | null
  }

  export type WishlistItemCountAggregateOutputType = {
    userId: number
    productId: number
    createdAt: number
    _all: number
  }


  export type WishlistItemMinAggregateInputType = {
    userId?: true
    productId?: true
    createdAt?: true
  }

  export type WishlistItemMaxAggregateInputType = {
    userId?: true
    productId?: true
    createdAt?: true
  }

  export type WishlistItemCountAggregateInputType = {
    userId?: true
    productId?: true
    createdAt?: true
    _all?: true
  }

  export type WishlistItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WishlistItem to aggregate.
     */
    where?: WishlistItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WishlistItems to fetch.
     */
    orderBy?: WishlistItemOrderByWithRelationInput | WishlistItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WishlistItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WishlistItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WishlistItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WishlistItems
    **/
    _count?: true | WishlistItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WishlistItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WishlistItemMaxAggregateInputType
  }

  export type GetWishlistItemAggregateType<T extends WishlistItemAggregateArgs> = {
        [P in keyof T & keyof AggregateWishlistItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWishlistItem[P]>
      : GetScalarType<T[P], AggregateWishlistItem[P]>
  }




  export type WishlistItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WishlistItemWhereInput
    orderBy?: WishlistItemOrderByWithAggregationInput | WishlistItemOrderByWithAggregationInput[]
    by: WishlistItemScalarFieldEnum[] | WishlistItemScalarFieldEnum
    having?: WishlistItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WishlistItemCountAggregateInputType | true
    _min?: WishlistItemMinAggregateInputType
    _max?: WishlistItemMaxAggregateInputType
  }

  export type WishlistItemGroupByOutputType = {
    userId: string
    productId: string
    createdAt: Date
    _count: WishlistItemCountAggregateOutputType | null
    _min: WishlistItemMinAggregateOutputType | null
    _max: WishlistItemMaxAggregateOutputType | null
  }

  type GetWishlistItemGroupByPayload<T extends WishlistItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WishlistItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WishlistItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WishlistItemGroupByOutputType[P]>
            : GetScalarType<T[P], WishlistItemGroupByOutputType[P]>
        }
      >
    >


  export type WishlistItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    productId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wishlistItem"]>

  export type WishlistItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    productId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wishlistItem"]>

  export type WishlistItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    productId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wishlistItem"]>

  export type WishlistItemSelectScalar = {
    userId?: boolean
    productId?: boolean
    createdAt?: boolean
  }

  export type WishlistItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "productId" | "createdAt", ExtArgs["result"]["wishlistItem"]>
  export type WishlistItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type WishlistItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type WishlistItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $WishlistItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WishlistItem"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: string
      productId: string
      createdAt: Date
    }, ExtArgs["result"]["wishlistItem"]>
    composites: {}
  }

  type WishlistItemGetPayload<S extends boolean | null | undefined | WishlistItemDefaultArgs> = $Result.GetResult<Prisma.$WishlistItemPayload, S>

  type WishlistItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WishlistItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WishlistItemCountAggregateInputType | true
    }

  export interface WishlistItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WishlistItem'], meta: { name: 'WishlistItem' } }
    /**
     * Find zero or one WishlistItem that matches the filter.
     * @param {WishlistItemFindUniqueArgs} args - Arguments to find a WishlistItem
     * @example
     * // Get one WishlistItem
     * const wishlistItem = await prisma.wishlistItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WishlistItemFindUniqueArgs>(args: SelectSubset<T, WishlistItemFindUniqueArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WishlistItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WishlistItemFindUniqueOrThrowArgs} args - Arguments to find a WishlistItem
     * @example
     * // Get one WishlistItem
     * const wishlistItem = await prisma.wishlistItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WishlistItemFindUniqueOrThrowArgs>(args: SelectSubset<T, WishlistItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WishlistItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemFindFirstArgs} args - Arguments to find a WishlistItem
     * @example
     * // Get one WishlistItem
     * const wishlistItem = await prisma.wishlistItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WishlistItemFindFirstArgs>(args?: SelectSubset<T, WishlistItemFindFirstArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WishlistItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemFindFirstOrThrowArgs} args - Arguments to find a WishlistItem
     * @example
     * // Get one WishlistItem
     * const wishlistItem = await prisma.wishlistItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WishlistItemFindFirstOrThrowArgs>(args?: SelectSubset<T, WishlistItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WishlistItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WishlistItems
     * const wishlistItems = await prisma.wishlistItem.findMany()
     * 
     * // Get first 10 WishlistItems
     * const wishlistItems = await prisma.wishlistItem.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const wishlistItemWithUserIdOnly = await prisma.wishlistItem.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends WishlistItemFindManyArgs>(args?: SelectSubset<T, WishlistItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WishlistItem.
     * @param {WishlistItemCreateArgs} args - Arguments to create a WishlistItem.
     * @example
     * // Create one WishlistItem
     * const WishlistItem = await prisma.wishlistItem.create({
     *   data: {
     *     // ... data to create a WishlistItem
     *   }
     * })
     * 
     */
    create<T extends WishlistItemCreateArgs>(args: SelectSubset<T, WishlistItemCreateArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WishlistItems.
     * @param {WishlistItemCreateManyArgs} args - Arguments to create many WishlistItems.
     * @example
     * // Create many WishlistItems
     * const wishlistItem = await prisma.wishlistItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WishlistItemCreateManyArgs>(args?: SelectSubset<T, WishlistItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WishlistItems and returns the data saved in the database.
     * @param {WishlistItemCreateManyAndReturnArgs} args - Arguments to create many WishlistItems.
     * @example
     * // Create many WishlistItems
     * const wishlistItem = await prisma.wishlistItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WishlistItems and only return the `userId`
     * const wishlistItemWithUserIdOnly = await prisma.wishlistItem.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WishlistItemCreateManyAndReturnArgs>(args?: SelectSubset<T, WishlistItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WishlistItem.
     * @param {WishlistItemDeleteArgs} args - Arguments to delete one WishlistItem.
     * @example
     * // Delete one WishlistItem
     * const WishlistItem = await prisma.wishlistItem.delete({
     *   where: {
     *     // ... filter to delete one WishlistItem
     *   }
     * })
     * 
     */
    delete<T extends WishlistItemDeleteArgs>(args: SelectSubset<T, WishlistItemDeleteArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WishlistItem.
     * @param {WishlistItemUpdateArgs} args - Arguments to update one WishlistItem.
     * @example
     * // Update one WishlistItem
     * const wishlistItem = await prisma.wishlistItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WishlistItemUpdateArgs>(args: SelectSubset<T, WishlistItemUpdateArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WishlistItems.
     * @param {WishlistItemDeleteManyArgs} args - Arguments to filter WishlistItems to delete.
     * @example
     * // Delete a few WishlistItems
     * const { count } = await prisma.wishlistItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WishlistItemDeleteManyArgs>(args?: SelectSubset<T, WishlistItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WishlistItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WishlistItems
     * const wishlistItem = await prisma.wishlistItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WishlistItemUpdateManyArgs>(args: SelectSubset<T, WishlistItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WishlistItems and returns the data updated in the database.
     * @param {WishlistItemUpdateManyAndReturnArgs} args - Arguments to update many WishlistItems.
     * @example
     * // Update many WishlistItems
     * const wishlistItem = await prisma.wishlistItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WishlistItems and only return the `userId`
     * const wishlistItemWithUserIdOnly = await prisma.wishlistItem.updateManyAndReturn({
     *   select: { userId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WishlistItemUpdateManyAndReturnArgs>(args: SelectSubset<T, WishlistItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WishlistItem.
     * @param {WishlistItemUpsertArgs} args - Arguments to update or create a WishlistItem.
     * @example
     * // Update or create a WishlistItem
     * const wishlistItem = await prisma.wishlistItem.upsert({
     *   create: {
     *     // ... data to create a WishlistItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WishlistItem we want to update
     *   }
     * })
     */
    upsert<T extends WishlistItemUpsertArgs>(args: SelectSubset<T, WishlistItemUpsertArgs<ExtArgs>>): Prisma__WishlistItemClient<$Result.GetResult<Prisma.$WishlistItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WishlistItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemCountArgs} args - Arguments to filter WishlistItems to count.
     * @example
     * // Count the number of WishlistItems
     * const count = await prisma.wishlistItem.count({
     *   where: {
     *     // ... the filter for the WishlistItems we want to count
     *   }
     * })
    **/
    count<T extends WishlistItemCountArgs>(
      args?: Subset<T, WishlistItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WishlistItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WishlistItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WishlistItemAggregateArgs>(args: Subset<T, WishlistItemAggregateArgs>): Prisma.PrismaPromise<GetWishlistItemAggregateType<T>>

    /**
     * Group by WishlistItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishlistItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WishlistItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WishlistItemGroupByArgs['orderBy'] }
        : { orderBy?: WishlistItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WishlistItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWishlistItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WishlistItem model
   */
  readonly fields: WishlistItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WishlistItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WishlistItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WishlistItem model
   */
  interface WishlistItemFieldRefs {
    readonly userId: FieldRef<"WishlistItem", 'String'>
    readonly productId: FieldRef<"WishlistItem", 'String'>
    readonly createdAt: FieldRef<"WishlistItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WishlistItem findUnique
   */
  export type WishlistItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * Filter, which WishlistItem to fetch.
     */
    where: WishlistItemWhereUniqueInput
  }

  /**
   * WishlistItem findUniqueOrThrow
   */
  export type WishlistItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * Filter, which WishlistItem to fetch.
     */
    where: WishlistItemWhereUniqueInput
  }

  /**
   * WishlistItem findFirst
   */
  export type WishlistItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * Filter, which WishlistItem to fetch.
     */
    where?: WishlistItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WishlistItems to fetch.
     */
    orderBy?: WishlistItemOrderByWithRelationInput | WishlistItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WishlistItems.
     */
    cursor?: WishlistItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WishlistItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WishlistItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WishlistItems.
     */
    distinct?: WishlistItemScalarFieldEnum | WishlistItemScalarFieldEnum[]
  }

  /**
   * WishlistItem findFirstOrThrow
   */
  export type WishlistItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * Filter, which WishlistItem to fetch.
     */
    where?: WishlistItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WishlistItems to fetch.
     */
    orderBy?: WishlistItemOrderByWithRelationInput | WishlistItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WishlistItems.
     */
    cursor?: WishlistItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WishlistItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WishlistItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WishlistItems.
     */
    distinct?: WishlistItemScalarFieldEnum | WishlistItemScalarFieldEnum[]
  }

  /**
   * WishlistItem findMany
   */
  export type WishlistItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * Filter, which WishlistItems to fetch.
     */
    where?: WishlistItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WishlistItems to fetch.
     */
    orderBy?: WishlistItemOrderByWithRelationInput | WishlistItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WishlistItems.
     */
    cursor?: WishlistItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WishlistItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WishlistItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WishlistItems.
     */
    distinct?: WishlistItemScalarFieldEnum | WishlistItemScalarFieldEnum[]
  }

  /**
   * WishlistItem create
   */
  export type WishlistItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * The data needed to create a WishlistItem.
     */
    data: XOR<WishlistItemCreateInput, WishlistItemUncheckedCreateInput>
  }

  /**
   * WishlistItem createMany
   */
  export type WishlistItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WishlistItems.
     */
    data: WishlistItemCreateManyInput | WishlistItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WishlistItem createManyAndReturn
   */
  export type WishlistItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * The data used to create many WishlistItems.
     */
    data: WishlistItemCreateManyInput | WishlistItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WishlistItem update
   */
  export type WishlistItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * The data needed to update a WishlistItem.
     */
    data: XOR<WishlistItemUpdateInput, WishlistItemUncheckedUpdateInput>
    /**
     * Choose, which WishlistItem to update.
     */
    where: WishlistItemWhereUniqueInput
  }

  /**
   * WishlistItem updateMany
   */
  export type WishlistItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WishlistItems.
     */
    data: XOR<WishlistItemUpdateManyMutationInput, WishlistItemUncheckedUpdateManyInput>
    /**
     * Filter which WishlistItems to update
     */
    where?: WishlistItemWhereInput
    /**
     * Limit how many WishlistItems to update.
     */
    limit?: number
  }

  /**
   * WishlistItem updateManyAndReturn
   */
  export type WishlistItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * The data used to update WishlistItems.
     */
    data: XOR<WishlistItemUpdateManyMutationInput, WishlistItemUncheckedUpdateManyInput>
    /**
     * Filter which WishlistItems to update
     */
    where?: WishlistItemWhereInput
    /**
     * Limit how many WishlistItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WishlistItem upsert
   */
  export type WishlistItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * The filter to search for the WishlistItem to update in case it exists.
     */
    where: WishlistItemWhereUniqueInput
    /**
     * In case the WishlistItem found by the `where` argument doesn't exist, create a new WishlistItem with this data.
     */
    create: XOR<WishlistItemCreateInput, WishlistItemUncheckedCreateInput>
    /**
     * In case the WishlistItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WishlistItemUpdateInput, WishlistItemUncheckedUpdateInput>
  }

  /**
   * WishlistItem delete
   */
  export type WishlistItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
    /**
     * Filter which WishlistItem to delete.
     */
    where: WishlistItemWhereUniqueInput
  }

  /**
   * WishlistItem deleteMany
   */
  export type WishlistItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WishlistItems to delete
     */
    where?: WishlistItemWhereInput
    /**
     * Limit how many WishlistItems to delete.
     */
    limit?: number
  }

  /**
   * WishlistItem without action
   */
  export type WishlistItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishlistItem
     */
    select?: WishlistItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WishlistItem
     */
    omit?: WishlistItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WishlistItemInclude<ExtArgs> | null
  }


  /**
   * Model ProductPhoto
   */

  export type AggregateProductPhoto = {
    _count: ProductPhotoCountAggregateOutputType | null
    _min: ProductPhotoMinAggregateOutputType | null
    _max: ProductPhotoMaxAggregateOutputType | null
  }

  export type ProductPhotoMinAggregateOutputType = {
    id: string | null
    photo1: string | null
    photo2: string | null
    photo3: string | null
    photo4: string | null
    productId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductPhotoMaxAggregateOutputType = {
    id: string | null
    photo1: string | null
    photo2: string | null
    photo3: string | null
    photo4: string | null
    productId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductPhotoCountAggregateOutputType = {
    id: number
    photo1: number
    photo2: number
    photo3: number
    photo4: number
    productId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductPhotoMinAggregateInputType = {
    id?: true
    photo1?: true
    photo2?: true
    photo3?: true
    photo4?: true
    productId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductPhotoMaxAggregateInputType = {
    id?: true
    photo1?: true
    photo2?: true
    photo3?: true
    photo4?: true
    productId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductPhotoCountAggregateInputType = {
    id?: true
    photo1?: true
    photo2?: true
    photo3?: true
    photo4?: true
    productId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductPhotoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductPhoto to aggregate.
     */
    where?: ProductPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPhotos to fetch.
     */
    orderBy?: ProductPhotoOrderByWithRelationInput | ProductPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductPhotos
    **/
    _count?: true | ProductPhotoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductPhotoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductPhotoMaxAggregateInputType
  }

  export type GetProductPhotoAggregateType<T extends ProductPhotoAggregateArgs> = {
        [P in keyof T & keyof AggregateProductPhoto]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductPhoto[P]>
      : GetScalarType<T[P], AggregateProductPhoto[P]>
  }




  export type ProductPhotoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductPhotoWhereInput
    orderBy?: ProductPhotoOrderByWithAggregationInput | ProductPhotoOrderByWithAggregationInput[]
    by: ProductPhotoScalarFieldEnum[] | ProductPhotoScalarFieldEnum
    having?: ProductPhotoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductPhotoCountAggregateInputType | true
    _min?: ProductPhotoMinAggregateInputType
    _max?: ProductPhotoMaxAggregateInputType
  }

  export type ProductPhotoGroupByOutputType = {
    id: string
    photo1: string
    photo2: string
    photo3: string
    photo4: string | null
    productId: string
    createdAt: Date
    updatedAt: Date
    _count: ProductPhotoCountAggregateOutputType | null
    _min: ProductPhotoMinAggregateOutputType | null
    _max: ProductPhotoMaxAggregateOutputType | null
  }

  type GetProductPhotoGroupByPayload<T extends ProductPhotoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductPhotoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductPhotoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductPhotoGroupByOutputType[P]>
            : GetScalarType<T[P], ProductPhotoGroupByOutputType[P]>
        }
      >
    >


  export type ProductPhotoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    photo1?: boolean
    photo2?: boolean
    photo3?: boolean
    photo4?: boolean
    productId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productPhoto"]>

  export type ProductPhotoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    photo1?: boolean
    photo2?: boolean
    photo3?: boolean
    photo4?: boolean
    productId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productPhoto"]>

  export type ProductPhotoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    photo1?: boolean
    photo2?: boolean
    photo3?: boolean
    photo4?: boolean
    productId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productPhoto"]>

  export type ProductPhotoSelectScalar = {
    id?: boolean
    photo1?: boolean
    photo2?: boolean
    photo3?: boolean
    photo4?: boolean
    productId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductPhotoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "photo1" | "photo2" | "photo3" | "photo4" | "productId" | "createdAt" | "updatedAt", ExtArgs["result"]["productPhoto"]>
  export type ProductPhotoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductPhotoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductPhotoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ProductPhotoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductPhoto"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      photo1: string
      photo2: string
      photo3: string
      photo4: string | null
      productId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["productPhoto"]>
    composites: {}
  }

  type ProductPhotoGetPayload<S extends boolean | null | undefined | ProductPhotoDefaultArgs> = $Result.GetResult<Prisma.$ProductPhotoPayload, S>

  type ProductPhotoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductPhotoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductPhotoCountAggregateInputType | true
    }

  export interface ProductPhotoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductPhoto'], meta: { name: 'ProductPhoto' } }
    /**
     * Find zero or one ProductPhoto that matches the filter.
     * @param {ProductPhotoFindUniqueArgs} args - Arguments to find a ProductPhoto
     * @example
     * // Get one ProductPhoto
     * const productPhoto = await prisma.productPhoto.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductPhotoFindUniqueArgs>(args: SelectSubset<T, ProductPhotoFindUniqueArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductPhoto that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductPhotoFindUniqueOrThrowArgs} args - Arguments to find a ProductPhoto
     * @example
     * // Get one ProductPhoto
     * const productPhoto = await prisma.productPhoto.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductPhotoFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductPhotoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductPhoto that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoFindFirstArgs} args - Arguments to find a ProductPhoto
     * @example
     * // Get one ProductPhoto
     * const productPhoto = await prisma.productPhoto.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductPhotoFindFirstArgs>(args?: SelectSubset<T, ProductPhotoFindFirstArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductPhoto that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoFindFirstOrThrowArgs} args - Arguments to find a ProductPhoto
     * @example
     * // Get one ProductPhoto
     * const productPhoto = await prisma.productPhoto.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductPhotoFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductPhotoFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductPhotos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductPhotos
     * const productPhotos = await prisma.productPhoto.findMany()
     * 
     * // Get first 10 ProductPhotos
     * const productPhotos = await prisma.productPhoto.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productPhotoWithIdOnly = await prisma.productPhoto.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductPhotoFindManyArgs>(args?: SelectSubset<T, ProductPhotoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductPhoto.
     * @param {ProductPhotoCreateArgs} args - Arguments to create a ProductPhoto.
     * @example
     * // Create one ProductPhoto
     * const ProductPhoto = await prisma.productPhoto.create({
     *   data: {
     *     // ... data to create a ProductPhoto
     *   }
     * })
     * 
     */
    create<T extends ProductPhotoCreateArgs>(args: SelectSubset<T, ProductPhotoCreateArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductPhotos.
     * @param {ProductPhotoCreateManyArgs} args - Arguments to create many ProductPhotos.
     * @example
     * // Create many ProductPhotos
     * const productPhoto = await prisma.productPhoto.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductPhotoCreateManyArgs>(args?: SelectSubset<T, ProductPhotoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductPhotos and returns the data saved in the database.
     * @param {ProductPhotoCreateManyAndReturnArgs} args - Arguments to create many ProductPhotos.
     * @example
     * // Create many ProductPhotos
     * const productPhoto = await prisma.productPhoto.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductPhotos and only return the `id`
     * const productPhotoWithIdOnly = await prisma.productPhoto.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductPhotoCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductPhotoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductPhoto.
     * @param {ProductPhotoDeleteArgs} args - Arguments to delete one ProductPhoto.
     * @example
     * // Delete one ProductPhoto
     * const ProductPhoto = await prisma.productPhoto.delete({
     *   where: {
     *     // ... filter to delete one ProductPhoto
     *   }
     * })
     * 
     */
    delete<T extends ProductPhotoDeleteArgs>(args: SelectSubset<T, ProductPhotoDeleteArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductPhoto.
     * @param {ProductPhotoUpdateArgs} args - Arguments to update one ProductPhoto.
     * @example
     * // Update one ProductPhoto
     * const productPhoto = await prisma.productPhoto.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductPhotoUpdateArgs>(args: SelectSubset<T, ProductPhotoUpdateArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductPhotos.
     * @param {ProductPhotoDeleteManyArgs} args - Arguments to filter ProductPhotos to delete.
     * @example
     * // Delete a few ProductPhotos
     * const { count } = await prisma.productPhoto.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductPhotoDeleteManyArgs>(args?: SelectSubset<T, ProductPhotoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductPhotos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductPhotos
     * const productPhoto = await prisma.productPhoto.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductPhotoUpdateManyArgs>(args: SelectSubset<T, ProductPhotoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductPhotos and returns the data updated in the database.
     * @param {ProductPhotoUpdateManyAndReturnArgs} args - Arguments to update many ProductPhotos.
     * @example
     * // Update many ProductPhotos
     * const productPhoto = await prisma.productPhoto.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductPhotos and only return the `id`
     * const productPhotoWithIdOnly = await prisma.productPhoto.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductPhotoUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductPhotoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductPhoto.
     * @param {ProductPhotoUpsertArgs} args - Arguments to update or create a ProductPhoto.
     * @example
     * // Update or create a ProductPhoto
     * const productPhoto = await prisma.productPhoto.upsert({
     *   create: {
     *     // ... data to create a ProductPhoto
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductPhoto we want to update
     *   }
     * })
     */
    upsert<T extends ProductPhotoUpsertArgs>(args: SelectSubset<T, ProductPhotoUpsertArgs<ExtArgs>>): Prisma__ProductPhotoClient<$Result.GetResult<Prisma.$ProductPhotoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductPhotos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoCountArgs} args - Arguments to filter ProductPhotos to count.
     * @example
     * // Count the number of ProductPhotos
     * const count = await prisma.productPhoto.count({
     *   where: {
     *     // ... the filter for the ProductPhotos we want to count
     *   }
     * })
    **/
    count<T extends ProductPhotoCountArgs>(
      args?: Subset<T, ProductPhotoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductPhotoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductPhoto.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductPhotoAggregateArgs>(args: Subset<T, ProductPhotoAggregateArgs>): Prisma.PrismaPromise<GetProductPhotoAggregateType<T>>

    /**
     * Group by ProductPhoto.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductPhotoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductPhotoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductPhotoGroupByArgs['orderBy'] }
        : { orderBy?: ProductPhotoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductPhotoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductPhotoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductPhoto model
   */
  readonly fields: ProductPhotoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductPhoto.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductPhotoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductPhoto model
   */
  interface ProductPhotoFieldRefs {
    readonly id: FieldRef<"ProductPhoto", 'String'>
    readonly photo1: FieldRef<"ProductPhoto", 'String'>
    readonly photo2: FieldRef<"ProductPhoto", 'String'>
    readonly photo3: FieldRef<"ProductPhoto", 'String'>
    readonly photo4: FieldRef<"ProductPhoto", 'String'>
    readonly productId: FieldRef<"ProductPhoto", 'String'>
    readonly createdAt: FieldRef<"ProductPhoto", 'DateTime'>
    readonly updatedAt: FieldRef<"ProductPhoto", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProductPhoto findUnique
   */
  export type ProductPhotoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * Filter, which ProductPhoto to fetch.
     */
    where: ProductPhotoWhereUniqueInput
  }

  /**
   * ProductPhoto findUniqueOrThrow
   */
  export type ProductPhotoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * Filter, which ProductPhoto to fetch.
     */
    where: ProductPhotoWhereUniqueInput
  }

  /**
   * ProductPhoto findFirst
   */
  export type ProductPhotoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * Filter, which ProductPhoto to fetch.
     */
    where?: ProductPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPhotos to fetch.
     */
    orderBy?: ProductPhotoOrderByWithRelationInput | ProductPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductPhotos.
     */
    cursor?: ProductPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductPhotos.
     */
    distinct?: ProductPhotoScalarFieldEnum | ProductPhotoScalarFieldEnum[]
  }

  /**
   * ProductPhoto findFirstOrThrow
   */
  export type ProductPhotoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * Filter, which ProductPhoto to fetch.
     */
    where?: ProductPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPhotos to fetch.
     */
    orderBy?: ProductPhotoOrderByWithRelationInput | ProductPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductPhotos.
     */
    cursor?: ProductPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductPhotos.
     */
    distinct?: ProductPhotoScalarFieldEnum | ProductPhotoScalarFieldEnum[]
  }

  /**
   * ProductPhoto findMany
   */
  export type ProductPhotoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * Filter, which ProductPhotos to fetch.
     */
    where?: ProductPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductPhotos to fetch.
     */
    orderBy?: ProductPhotoOrderByWithRelationInput | ProductPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductPhotos.
     */
    cursor?: ProductPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductPhotos.
     */
    distinct?: ProductPhotoScalarFieldEnum | ProductPhotoScalarFieldEnum[]
  }

  /**
   * ProductPhoto create
   */
  export type ProductPhotoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductPhoto.
     */
    data: XOR<ProductPhotoCreateInput, ProductPhotoUncheckedCreateInput>
  }

  /**
   * ProductPhoto createMany
   */
  export type ProductPhotoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductPhotos.
     */
    data: ProductPhotoCreateManyInput | ProductPhotoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductPhoto createManyAndReturn
   */
  export type ProductPhotoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * The data used to create many ProductPhotos.
     */
    data: ProductPhotoCreateManyInput | ProductPhotoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductPhoto update
   */
  export type ProductPhotoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductPhoto.
     */
    data: XOR<ProductPhotoUpdateInput, ProductPhotoUncheckedUpdateInput>
    /**
     * Choose, which ProductPhoto to update.
     */
    where: ProductPhotoWhereUniqueInput
  }

  /**
   * ProductPhoto updateMany
   */
  export type ProductPhotoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductPhotos.
     */
    data: XOR<ProductPhotoUpdateManyMutationInput, ProductPhotoUncheckedUpdateManyInput>
    /**
     * Filter which ProductPhotos to update
     */
    where?: ProductPhotoWhereInput
    /**
     * Limit how many ProductPhotos to update.
     */
    limit?: number
  }

  /**
   * ProductPhoto updateManyAndReturn
   */
  export type ProductPhotoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * The data used to update ProductPhotos.
     */
    data: XOR<ProductPhotoUpdateManyMutationInput, ProductPhotoUncheckedUpdateManyInput>
    /**
     * Filter which ProductPhotos to update
     */
    where?: ProductPhotoWhereInput
    /**
     * Limit how many ProductPhotos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductPhoto upsert
   */
  export type ProductPhotoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductPhoto to update in case it exists.
     */
    where: ProductPhotoWhereUniqueInput
    /**
     * In case the ProductPhoto found by the `where` argument doesn't exist, create a new ProductPhoto with this data.
     */
    create: XOR<ProductPhotoCreateInput, ProductPhotoUncheckedCreateInput>
    /**
     * In case the ProductPhoto was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductPhotoUpdateInput, ProductPhotoUncheckedUpdateInput>
  }

  /**
   * ProductPhoto delete
   */
  export type ProductPhotoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
    /**
     * Filter which ProductPhoto to delete.
     */
    where: ProductPhotoWhereUniqueInput
  }

  /**
   * ProductPhoto deleteMany
   */
  export type ProductPhotoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductPhotos to delete
     */
    where?: ProductPhotoWhereInput
    /**
     * Limit how many ProductPhotos to delete.
     */
    limit?: number
  }

  /**
   * ProductPhoto without action
   */
  export type ProductPhotoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductPhoto
     */
    select?: ProductPhotoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductPhoto
     */
    omit?: ProductPhotoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductPhotoInclude<ExtArgs> | null
  }


  /**
   * Model ItineraryDay
   */

  export type AggregateItineraryDay = {
    _count: ItineraryDayCountAggregateOutputType | null
    _avg: ItineraryDayAvgAggregateOutputType | null
    _sum: ItineraryDaySumAggregateOutputType | null
    _min: ItineraryDayMinAggregateOutputType | null
    _max: ItineraryDayMaxAggregateOutputType | null
  }

  export type ItineraryDayAvgAggregateOutputType = {
    dayNumber: number | null
  }

  export type ItineraryDaySumAggregateOutputType = {
    dayNumber: number | null
  }

  export type ItineraryDayMinAggregateOutputType = {
    id: string | null
    dayNumber: number | null
    image: string | null
    description: string | null
    productId: string | null
  }

  export type ItineraryDayMaxAggregateOutputType = {
    id: string | null
    dayNumber: number | null
    image: string | null
    description: string | null
    productId: string | null
  }

  export type ItineraryDayCountAggregateOutputType = {
    id: number
    dayNumber: number
    image: number
    description: number
    productId: number
    _all: number
  }


  export type ItineraryDayAvgAggregateInputType = {
    dayNumber?: true
  }

  export type ItineraryDaySumAggregateInputType = {
    dayNumber?: true
  }

  export type ItineraryDayMinAggregateInputType = {
    id?: true
    dayNumber?: true
    image?: true
    description?: true
    productId?: true
  }

  export type ItineraryDayMaxAggregateInputType = {
    id?: true
    dayNumber?: true
    image?: true
    description?: true
    productId?: true
  }

  export type ItineraryDayCountAggregateInputType = {
    id?: true
    dayNumber?: true
    image?: true
    description?: true
    productId?: true
    _all?: true
  }

  export type ItineraryDayAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ItineraryDay to aggregate.
     */
    where?: ItineraryDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItineraryDays to fetch.
     */
    orderBy?: ItineraryDayOrderByWithRelationInput | ItineraryDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ItineraryDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItineraryDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItineraryDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ItineraryDays
    **/
    _count?: true | ItineraryDayCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ItineraryDayAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ItineraryDaySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ItineraryDayMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ItineraryDayMaxAggregateInputType
  }

  export type GetItineraryDayAggregateType<T extends ItineraryDayAggregateArgs> = {
        [P in keyof T & keyof AggregateItineraryDay]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateItineraryDay[P]>
      : GetScalarType<T[P], AggregateItineraryDay[P]>
  }




  export type ItineraryDayGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItineraryDayWhereInput
    orderBy?: ItineraryDayOrderByWithAggregationInput | ItineraryDayOrderByWithAggregationInput[]
    by: ItineraryDayScalarFieldEnum[] | ItineraryDayScalarFieldEnum
    having?: ItineraryDayScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ItineraryDayCountAggregateInputType | true
    _avg?: ItineraryDayAvgAggregateInputType
    _sum?: ItineraryDaySumAggregateInputType
    _min?: ItineraryDayMinAggregateInputType
    _max?: ItineraryDayMaxAggregateInputType
  }

  export type ItineraryDayGroupByOutputType = {
    id: string
    dayNumber: number
    image: string | null
    description: string
    productId: string
    _count: ItineraryDayCountAggregateOutputType | null
    _avg: ItineraryDayAvgAggregateOutputType | null
    _sum: ItineraryDaySumAggregateOutputType | null
    _min: ItineraryDayMinAggregateOutputType | null
    _max: ItineraryDayMaxAggregateOutputType | null
  }

  type GetItineraryDayGroupByPayload<T extends ItineraryDayGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ItineraryDayGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ItineraryDayGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ItineraryDayGroupByOutputType[P]>
            : GetScalarType<T[P], ItineraryDayGroupByOutputType[P]>
        }
      >
    >


  export type ItineraryDaySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dayNumber?: boolean
    image?: boolean
    description?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itineraryDay"]>

  export type ItineraryDaySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dayNumber?: boolean
    image?: boolean
    description?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itineraryDay"]>

  export type ItineraryDaySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dayNumber?: boolean
    image?: boolean
    description?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itineraryDay"]>

  export type ItineraryDaySelectScalar = {
    id?: boolean
    dayNumber?: boolean
    image?: boolean
    description?: boolean
    productId?: boolean
  }

  export type ItineraryDayOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "dayNumber" | "image" | "description" | "productId", ExtArgs["result"]["itineraryDay"]>
  export type ItineraryDayInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ItineraryDayIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ItineraryDayIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ItineraryDayPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ItineraryDay"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      dayNumber: number
      image: string | null
      description: string
      productId: string
    }, ExtArgs["result"]["itineraryDay"]>
    composites: {}
  }

  type ItineraryDayGetPayload<S extends boolean | null | undefined | ItineraryDayDefaultArgs> = $Result.GetResult<Prisma.$ItineraryDayPayload, S>

  type ItineraryDayCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ItineraryDayFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ItineraryDayCountAggregateInputType | true
    }

  export interface ItineraryDayDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ItineraryDay'], meta: { name: 'ItineraryDay' } }
    /**
     * Find zero or one ItineraryDay that matches the filter.
     * @param {ItineraryDayFindUniqueArgs} args - Arguments to find a ItineraryDay
     * @example
     * // Get one ItineraryDay
     * const itineraryDay = await prisma.itineraryDay.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ItineraryDayFindUniqueArgs>(args: SelectSubset<T, ItineraryDayFindUniqueArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ItineraryDay that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ItineraryDayFindUniqueOrThrowArgs} args - Arguments to find a ItineraryDay
     * @example
     * // Get one ItineraryDay
     * const itineraryDay = await prisma.itineraryDay.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ItineraryDayFindUniqueOrThrowArgs>(args: SelectSubset<T, ItineraryDayFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ItineraryDay that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayFindFirstArgs} args - Arguments to find a ItineraryDay
     * @example
     * // Get one ItineraryDay
     * const itineraryDay = await prisma.itineraryDay.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ItineraryDayFindFirstArgs>(args?: SelectSubset<T, ItineraryDayFindFirstArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ItineraryDay that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayFindFirstOrThrowArgs} args - Arguments to find a ItineraryDay
     * @example
     * // Get one ItineraryDay
     * const itineraryDay = await prisma.itineraryDay.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ItineraryDayFindFirstOrThrowArgs>(args?: SelectSubset<T, ItineraryDayFindFirstOrThrowArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ItineraryDays that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ItineraryDays
     * const itineraryDays = await prisma.itineraryDay.findMany()
     * 
     * // Get first 10 ItineraryDays
     * const itineraryDays = await prisma.itineraryDay.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const itineraryDayWithIdOnly = await prisma.itineraryDay.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ItineraryDayFindManyArgs>(args?: SelectSubset<T, ItineraryDayFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ItineraryDay.
     * @param {ItineraryDayCreateArgs} args - Arguments to create a ItineraryDay.
     * @example
     * // Create one ItineraryDay
     * const ItineraryDay = await prisma.itineraryDay.create({
     *   data: {
     *     // ... data to create a ItineraryDay
     *   }
     * })
     * 
     */
    create<T extends ItineraryDayCreateArgs>(args: SelectSubset<T, ItineraryDayCreateArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ItineraryDays.
     * @param {ItineraryDayCreateManyArgs} args - Arguments to create many ItineraryDays.
     * @example
     * // Create many ItineraryDays
     * const itineraryDay = await prisma.itineraryDay.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ItineraryDayCreateManyArgs>(args?: SelectSubset<T, ItineraryDayCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ItineraryDays and returns the data saved in the database.
     * @param {ItineraryDayCreateManyAndReturnArgs} args - Arguments to create many ItineraryDays.
     * @example
     * // Create many ItineraryDays
     * const itineraryDay = await prisma.itineraryDay.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ItineraryDays and only return the `id`
     * const itineraryDayWithIdOnly = await prisma.itineraryDay.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ItineraryDayCreateManyAndReturnArgs>(args?: SelectSubset<T, ItineraryDayCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ItineraryDay.
     * @param {ItineraryDayDeleteArgs} args - Arguments to delete one ItineraryDay.
     * @example
     * // Delete one ItineraryDay
     * const ItineraryDay = await prisma.itineraryDay.delete({
     *   where: {
     *     // ... filter to delete one ItineraryDay
     *   }
     * })
     * 
     */
    delete<T extends ItineraryDayDeleteArgs>(args: SelectSubset<T, ItineraryDayDeleteArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ItineraryDay.
     * @param {ItineraryDayUpdateArgs} args - Arguments to update one ItineraryDay.
     * @example
     * // Update one ItineraryDay
     * const itineraryDay = await prisma.itineraryDay.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ItineraryDayUpdateArgs>(args: SelectSubset<T, ItineraryDayUpdateArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ItineraryDays.
     * @param {ItineraryDayDeleteManyArgs} args - Arguments to filter ItineraryDays to delete.
     * @example
     * // Delete a few ItineraryDays
     * const { count } = await prisma.itineraryDay.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ItineraryDayDeleteManyArgs>(args?: SelectSubset<T, ItineraryDayDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ItineraryDays.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ItineraryDays
     * const itineraryDay = await prisma.itineraryDay.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ItineraryDayUpdateManyArgs>(args: SelectSubset<T, ItineraryDayUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ItineraryDays and returns the data updated in the database.
     * @param {ItineraryDayUpdateManyAndReturnArgs} args - Arguments to update many ItineraryDays.
     * @example
     * // Update many ItineraryDays
     * const itineraryDay = await prisma.itineraryDay.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ItineraryDays and only return the `id`
     * const itineraryDayWithIdOnly = await prisma.itineraryDay.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ItineraryDayUpdateManyAndReturnArgs>(args: SelectSubset<T, ItineraryDayUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ItineraryDay.
     * @param {ItineraryDayUpsertArgs} args - Arguments to update or create a ItineraryDay.
     * @example
     * // Update or create a ItineraryDay
     * const itineraryDay = await prisma.itineraryDay.upsert({
     *   create: {
     *     // ... data to create a ItineraryDay
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ItineraryDay we want to update
     *   }
     * })
     */
    upsert<T extends ItineraryDayUpsertArgs>(args: SelectSubset<T, ItineraryDayUpsertArgs<ExtArgs>>): Prisma__ItineraryDayClient<$Result.GetResult<Prisma.$ItineraryDayPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ItineraryDays.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayCountArgs} args - Arguments to filter ItineraryDays to count.
     * @example
     * // Count the number of ItineraryDays
     * const count = await prisma.itineraryDay.count({
     *   where: {
     *     // ... the filter for the ItineraryDays we want to count
     *   }
     * })
    **/
    count<T extends ItineraryDayCountArgs>(
      args?: Subset<T, ItineraryDayCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ItineraryDayCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ItineraryDay.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ItineraryDayAggregateArgs>(args: Subset<T, ItineraryDayAggregateArgs>): Prisma.PrismaPromise<GetItineraryDayAggregateType<T>>

    /**
     * Group by ItineraryDay.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItineraryDayGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ItineraryDayGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ItineraryDayGroupByArgs['orderBy'] }
        : { orderBy?: ItineraryDayGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ItineraryDayGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetItineraryDayGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ItineraryDay model
   */
  readonly fields: ItineraryDayFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ItineraryDay.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ItineraryDayClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ItineraryDay model
   */
  interface ItineraryDayFieldRefs {
    readonly id: FieldRef<"ItineraryDay", 'String'>
    readonly dayNumber: FieldRef<"ItineraryDay", 'Int'>
    readonly image: FieldRef<"ItineraryDay", 'String'>
    readonly description: FieldRef<"ItineraryDay", 'String'>
    readonly productId: FieldRef<"ItineraryDay", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ItineraryDay findUnique
   */
  export type ItineraryDayFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * Filter, which ItineraryDay to fetch.
     */
    where: ItineraryDayWhereUniqueInput
  }

  /**
   * ItineraryDay findUniqueOrThrow
   */
  export type ItineraryDayFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * Filter, which ItineraryDay to fetch.
     */
    where: ItineraryDayWhereUniqueInput
  }

  /**
   * ItineraryDay findFirst
   */
  export type ItineraryDayFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * Filter, which ItineraryDay to fetch.
     */
    where?: ItineraryDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItineraryDays to fetch.
     */
    orderBy?: ItineraryDayOrderByWithRelationInput | ItineraryDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ItineraryDays.
     */
    cursor?: ItineraryDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItineraryDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItineraryDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItineraryDays.
     */
    distinct?: ItineraryDayScalarFieldEnum | ItineraryDayScalarFieldEnum[]
  }

  /**
   * ItineraryDay findFirstOrThrow
   */
  export type ItineraryDayFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * Filter, which ItineraryDay to fetch.
     */
    where?: ItineraryDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItineraryDays to fetch.
     */
    orderBy?: ItineraryDayOrderByWithRelationInput | ItineraryDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ItineraryDays.
     */
    cursor?: ItineraryDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItineraryDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItineraryDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItineraryDays.
     */
    distinct?: ItineraryDayScalarFieldEnum | ItineraryDayScalarFieldEnum[]
  }

  /**
   * ItineraryDay findMany
   */
  export type ItineraryDayFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * Filter, which ItineraryDays to fetch.
     */
    where?: ItineraryDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItineraryDays to fetch.
     */
    orderBy?: ItineraryDayOrderByWithRelationInput | ItineraryDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ItineraryDays.
     */
    cursor?: ItineraryDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItineraryDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItineraryDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItineraryDays.
     */
    distinct?: ItineraryDayScalarFieldEnum | ItineraryDayScalarFieldEnum[]
  }

  /**
   * ItineraryDay create
   */
  export type ItineraryDayCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * The data needed to create a ItineraryDay.
     */
    data: XOR<ItineraryDayCreateInput, ItineraryDayUncheckedCreateInput>
  }

  /**
   * ItineraryDay createMany
   */
  export type ItineraryDayCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ItineraryDays.
     */
    data: ItineraryDayCreateManyInput | ItineraryDayCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ItineraryDay createManyAndReturn
   */
  export type ItineraryDayCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * The data used to create many ItineraryDays.
     */
    data: ItineraryDayCreateManyInput | ItineraryDayCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ItineraryDay update
   */
  export type ItineraryDayUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * The data needed to update a ItineraryDay.
     */
    data: XOR<ItineraryDayUpdateInput, ItineraryDayUncheckedUpdateInput>
    /**
     * Choose, which ItineraryDay to update.
     */
    where: ItineraryDayWhereUniqueInput
  }

  /**
   * ItineraryDay updateMany
   */
  export type ItineraryDayUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ItineraryDays.
     */
    data: XOR<ItineraryDayUpdateManyMutationInput, ItineraryDayUncheckedUpdateManyInput>
    /**
     * Filter which ItineraryDays to update
     */
    where?: ItineraryDayWhereInput
    /**
     * Limit how many ItineraryDays to update.
     */
    limit?: number
  }

  /**
   * ItineraryDay updateManyAndReturn
   */
  export type ItineraryDayUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * The data used to update ItineraryDays.
     */
    data: XOR<ItineraryDayUpdateManyMutationInput, ItineraryDayUncheckedUpdateManyInput>
    /**
     * Filter which ItineraryDays to update
     */
    where?: ItineraryDayWhereInput
    /**
     * Limit how many ItineraryDays to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ItineraryDay upsert
   */
  export type ItineraryDayUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * The filter to search for the ItineraryDay to update in case it exists.
     */
    where: ItineraryDayWhereUniqueInput
    /**
     * In case the ItineraryDay found by the `where` argument doesn't exist, create a new ItineraryDay with this data.
     */
    create: XOR<ItineraryDayCreateInput, ItineraryDayUncheckedCreateInput>
    /**
     * In case the ItineraryDay was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ItineraryDayUpdateInput, ItineraryDayUncheckedUpdateInput>
  }

  /**
   * ItineraryDay delete
   */
  export type ItineraryDayDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
    /**
     * Filter which ItineraryDay to delete.
     */
    where: ItineraryDayWhereUniqueInput
  }

  /**
   * ItineraryDay deleteMany
   */
  export type ItineraryDayDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ItineraryDays to delete
     */
    where?: ItineraryDayWhereInput
    /**
     * Limit how many ItineraryDays to delete.
     */
    limit?: number
  }

  /**
   * ItineraryDay without action
   */
  export type ItineraryDayDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItineraryDay
     */
    select?: ItineraryDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItineraryDay
     */
    omit?: ItineraryDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItineraryDayInclude<ExtArgs> | null
  }


  /**
   * Model DepartureDate
   */

  export type AggregateDepartureDate = {
    _count: DepartureDateCountAggregateOutputType | null
    _avg: DepartureDateAvgAggregateOutputType | null
    _sum: DepartureDateSumAggregateOutputType | null
    _min: DepartureDateMinAggregateOutputType | null
    _max: DepartureDateMaxAggregateOutputType | null
  }

  export type DepartureDateAvgAggregateOutputType = {
    totalSeats: number | null
    availableSeats: number | null
  }

  export type DepartureDateSumAggregateOutputType = {
    totalSeats: number | null
    availableSeats: number | null
  }

  export type DepartureDateMinAggregateOutputType = {
    id: string | null
    startDate: Date | null
    endDate: Date | null
    totalSeats: number | null
    availableSeats: number | null
    productId: string | null
  }

  export type DepartureDateMaxAggregateOutputType = {
    id: string | null
    startDate: Date | null
    endDate: Date | null
    totalSeats: number | null
    availableSeats: number | null
    productId: string | null
  }

  export type DepartureDateCountAggregateOutputType = {
    id: number
    startDate: number
    endDate: number
    totalSeats: number
    availableSeats: number
    productId: number
    _all: number
  }


  export type DepartureDateAvgAggregateInputType = {
    totalSeats?: true
    availableSeats?: true
  }

  export type DepartureDateSumAggregateInputType = {
    totalSeats?: true
    availableSeats?: true
  }

  export type DepartureDateMinAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    totalSeats?: true
    availableSeats?: true
    productId?: true
  }

  export type DepartureDateMaxAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    totalSeats?: true
    availableSeats?: true
    productId?: true
  }

  export type DepartureDateCountAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    totalSeats?: true
    availableSeats?: true
    productId?: true
    _all?: true
  }

  export type DepartureDateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartureDate to aggregate.
     */
    where?: DepartureDateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartureDates to fetch.
     */
    orderBy?: DepartureDateOrderByWithRelationInput | DepartureDateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepartureDateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartureDates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartureDates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DepartureDates
    **/
    _count?: true | DepartureDateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepartureDateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepartureDateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepartureDateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepartureDateMaxAggregateInputType
  }

  export type GetDepartureDateAggregateType<T extends DepartureDateAggregateArgs> = {
        [P in keyof T & keyof AggregateDepartureDate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepartureDate[P]>
      : GetScalarType<T[P], AggregateDepartureDate[P]>
  }




  export type DepartureDateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartureDateWhereInput
    orderBy?: DepartureDateOrderByWithAggregationInput | DepartureDateOrderByWithAggregationInput[]
    by: DepartureDateScalarFieldEnum[] | DepartureDateScalarFieldEnum
    having?: DepartureDateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepartureDateCountAggregateInputType | true
    _avg?: DepartureDateAvgAggregateInputType
    _sum?: DepartureDateSumAggregateInputType
    _min?: DepartureDateMinAggregateInputType
    _max?: DepartureDateMaxAggregateInputType
  }

  export type DepartureDateGroupByOutputType = {
    id: string
    startDate: Date
    endDate: Date
    totalSeats: number
    availableSeats: number
    productId: string
    _count: DepartureDateCountAggregateOutputType | null
    _avg: DepartureDateAvgAggregateOutputType | null
    _sum: DepartureDateSumAggregateOutputType | null
    _min: DepartureDateMinAggregateOutputType | null
    _max: DepartureDateMaxAggregateOutputType | null
  }

  type GetDepartureDateGroupByPayload<T extends DepartureDateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepartureDateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepartureDateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepartureDateGroupByOutputType[P]>
            : GetScalarType<T[P], DepartureDateGroupByOutputType[P]>
        }
      >
    >


  export type DepartureDateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    totalSeats?: boolean
    availableSeats?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["departureDate"]>

  export type DepartureDateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    totalSeats?: boolean
    availableSeats?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["departureDate"]>

  export type DepartureDateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    totalSeats?: boolean
    availableSeats?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["departureDate"]>

  export type DepartureDateSelectScalar = {
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    totalSeats?: boolean
    availableSeats?: boolean
    productId?: boolean
  }

  export type DepartureDateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "startDate" | "endDate" | "totalSeats" | "availableSeats" | "productId", ExtArgs["result"]["departureDate"]>
  export type DepartureDateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type DepartureDateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type DepartureDateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $DepartureDatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DepartureDate"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      startDate: Date
      endDate: Date
      totalSeats: number
      availableSeats: number
      productId: string
    }, ExtArgs["result"]["departureDate"]>
    composites: {}
  }

  type DepartureDateGetPayload<S extends boolean | null | undefined | DepartureDateDefaultArgs> = $Result.GetResult<Prisma.$DepartureDatePayload, S>

  type DepartureDateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepartureDateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepartureDateCountAggregateInputType | true
    }

  export interface DepartureDateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DepartureDate'], meta: { name: 'DepartureDate' } }
    /**
     * Find zero or one DepartureDate that matches the filter.
     * @param {DepartureDateFindUniqueArgs} args - Arguments to find a DepartureDate
     * @example
     * // Get one DepartureDate
     * const departureDate = await prisma.departureDate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartureDateFindUniqueArgs>(args: SelectSubset<T, DepartureDateFindUniqueArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DepartureDate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartureDateFindUniqueOrThrowArgs} args - Arguments to find a DepartureDate
     * @example
     * // Get one DepartureDate
     * const departureDate = await prisma.departureDate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartureDateFindUniqueOrThrowArgs>(args: SelectSubset<T, DepartureDateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartureDate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateFindFirstArgs} args - Arguments to find a DepartureDate
     * @example
     * // Get one DepartureDate
     * const departureDate = await prisma.departureDate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartureDateFindFirstArgs>(args?: SelectSubset<T, DepartureDateFindFirstArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DepartureDate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateFindFirstOrThrowArgs} args - Arguments to find a DepartureDate
     * @example
     * // Get one DepartureDate
     * const departureDate = await prisma.departureDate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartureDateFindFirstOrThrowArgs>(args?: SelectSubset<T, DepartureDateFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DepartureDates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DepartureDates
     * const departureDates = await prisma.departureDate.findMany()
     * 
     * // Get first 10 DepartureDates
     * const departureDates = await prisma.departureDate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const departureDateWithIdOnly = await prisma.departureDate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DepartureDateFindManyArgs>(args?: SelectSubset<T, DepartureDateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DepartureDate.
     * @param {DepartureDateCreateArgs} args - Arguments to create a DepartureDate.
     * @example
     * // Create one DepartureDate
     * const DepartureDate = await prisma.departureDate.create({
     *   data: {
     *     // ... data to create a DepartureDate
     *   }
     * })
     * 
     */
    create<T extends DepartureDateCreateArgs>(args: SelectSubset<T, DepartureDateCreateArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DepartureDates.
     * @param {DepartureDateCreateManyArgs} args - Arguments to create many DepartureDates.
     * @example
     * // Create many DepartureDates
     * const departureDate = await prisma.departureDate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepartureDateCreateManyArgs>(args?: SelectSubset<T, DepartureDateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DepartureDates and returns the data saved in the database.
     * @param {DepartureDateCreateManyAndReturnArgs} args - Arguments to create many DepartureDates.
     * @example
     * // Create many DepartureDates
     * const departureDate = await prisma.departureDate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DepartureDates and only return the `id`
     * const departureDateWithIdOnly = await prisma.departureDate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepartureDateCreateManyAndReturnArgs>(args?: SelectSubset<T, DepartureDateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DepartureDate.
     * @param {DepartureDateDeleteArgs} args - Arguments to delete one DepartureDate.
     * @example
     * // Delete one DepartureDate
     * const DepartureDate = await prisma.departureDate.delete({
     *   where: {
     *     // ... filter to delete one DepartureDate
     *   }
     * })
     * 
     */
    delete<T extends DepartureDateDeleteArgs>(args: SelectSubset<T, DepartureDateDeleteArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DepartureDate.
     * @param {DepartureDateUpdateArgs} args - Arguments to update one DepartureDate.
     * @example
     * // Update one DepartureDate
     * const departureDate = await prisma.departureDate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepartureDateUpdateArgs>(args: SelectSubset<T, DepartureDateUpdateArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DepartureDates.
     * @param {DepartureDateDeleteManyArgs} args - Arguments to filter DepartureDates to delete.
     * @example
     * // Delete a few DepartureDates
     * const { count } = await prisma.departureDate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepartureDateDeleteManyArgs>(args?: SelectSubset<T, DepartureDateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartureDates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DepartureDates
     * const departureDate = await prisma.departureDate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepartureDateUpdateManyArgs>(args: SelectSubset<T, DepartureDateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DepartureDates and returns the data updated in the database.
     * @param {DepartureDateUpdateManyAndReturnArgs} args - Arguments to update many DepartureDates.
     * @example
     * // Update many DepartureDates
     * const departureDate = await prisma.departureDate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DepartureDates and only return the `id`
     * const departureDateWithIdOnly = await prisma.departureDate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DepartureDateUpdateManyAndReturnArgs>(args: SelectSubset<T, DepartureDateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DepartureDate.
     * @param {DepartureDateUpsertArgs} args - Arguments to update or create a DepartureDate.
     * @example
     * // Update or create a DepartureDate
     * const departureDate = await prisma.departureDate.upsert({
     *   create: {
     *     // ... data to create a DepartureDate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DepartureDate we want to update
     *   }
     * })
     */
    upsert<T extends DepartureDateUpsertArgs>(args: SelectSubset<T, DepartureDateUpsertArgs<ExtArgs>>): Prisma__DepartureDateClient<$Result.GetResult<Prisma.$DepartureDatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DepartureDates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateCountArgs} args - Arguments to filter DepartureDates to count.
     * @example
     * // Count the number of DepartureDates
     * const count = await prisma.departureDate.count({
     *   where: {
     *     // ... the filter for the DepartureDates we want to count
     *   }
     * })
    **/
    count<T extends DepartureDateCountArgs>(
      args?: Subset<T, DepartureDateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepartureDateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DepartureDate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DepartureDateAggregateArgs>(args: Subset<T, DepartureDateAggregateArgs>): Prisma.PrismaPromise<GetDepartureDateAggregateType<T>>

    /**
     * Group by DepartureDate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartureDateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DepartureDateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepartureDateGroupByArgs['orderBy'] }
        : { orderBy?: DepartureDateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DepartureDateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartureDateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DepartureDate model
   */
  readonly fields: DepartureDateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DepartureDate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepartureDateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DepartureDate model
   */
  interface DepartureDateFieldRefs {
    readonly id: FieldRef<"DepartureDate", 'String'>
    readonly startDate: FieldRef<"DepartureDate", 'DateTime'>
    readonly endDate: FieldRef<"DepartureDate", 'DateTime'>
    readonly totalSeats: FieldRef<"DepartureDate", 'Int'>
    readonly availableSeats: FieldRef<"DepartureDate", 'Int'>
    readonly productId: FieldRef<"DepartureDate", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DepartureDate findUnique
   */
  export type DepartureDateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * Filter, which DepartureDate to fetch.
     */
    where: DepartureDateWhereUniqueInput
  }

  /**
   * DepartureDate findUniqueOrThrow
   */
  export type DepartureDateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * Filter, which DepartureDate to fetch.
     */
    where: DepartureDateWhereUniqueInput
  }

  /**
   * DepartureDate findFirst
   */
  export type DepartureDateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * Filter, which DepartureDate to fetch.
     */
    where?: DepartureDateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartureDates to fetch.
     */
    orderBy?: DepartureDateOrderByWithRelationInput | DepartureDateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartureDates.
     */
    cursor?: DepartureDateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartureDates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartureDates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartureDates.
     */
    distinct?: DepartureDateScalarFieldEnum | DepartureDateScalarFieldEnum[]
  }

  /**
   * DepartureDate findFirstOrThrow
   */
  export type DepartureDateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * Filter, which DepartureDate to fetch.
     */
    where?: DepartureDateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartureDates to fetch.
     */
    orderBy?: DepartureDateOrderByWithRelationInput | DepartureDateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DepartureDates.
     */
    cursor?: DepartureDateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartureDates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartureDates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartureDates.
     */
    distinct?: DepartureDateScalarFieldEnum | DepartureDateScalarFieldEnum[]
  }

  /**
   * DepartureDate findMany
   */
  export type DepartureDateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * Filter, which DepartureDates to fetch.
     */
    where?: DepartureDateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DepartureDates to fetch.
     */
    orderBy?: DepartureDateOrderByWithRelationInput | DepartureDateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DepartureDates.
     */
    cursor?: DepartureDateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DepartureDates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DepartureDates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DepartureDates.
     */
    distinct?: DepartureDateScalarFieldEnum | DepartureDateScalarFieldEnum[]
  }

  /**
   * DepartureDate create
   */
  export type DepartureDateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * The data needed to create a DepartureDate.
     */
    data: XOR<DepartureDateCreateInput, DepartureDateUncheckedCreateInput>
  }

  /**
   * DepartureDate createMany
   */
  export type DepartureDateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DepartureDates.
     */
    data: DepartureDateCreateManyInput | DepartureDateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DepartureDate createManyAndReturn
   */
  export type DepartureDateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * The data used to create many DepartureDates.
     */
    data: DepartureDateCreateManyInput | DepartureDateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DepartureDate update
   */
  export type DepartureDateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * The data needed to update a DepartureDate.
     */
    data: XOR<DepartureDateUpdateInput, DepartureDateUncheckedUpdateInput>
    /**
     * Choose, which DepartureDate to update.
     */
    where: DepartureDateWhereUniqueInput
  }

  /**
   * DepartureDate updateMany
   */
  export type DepartureDateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DepartureDates.
     */
    data: XOR<DepartureDateUpdateManyMutationInput, DepartureDateUncheckedUpdateManyInput>
    /**
     * Filter which DepartureDates to update
     */
    where?: DepartureDateWhereInput
    /**
     * Limit how many DepartureDates to update.
     */
    limit?: number
  }

  /**
   * DepartureDate updateManyAndReturn
   */
  export type DepartureDateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * The data used to update DepartureDates.
     */
    data: XOR<DepartureDateUpdateManyMutationInput, DepartureDateUncheckedUpdateManyInput>
    /**
     * Filter which DepartureDates to update
     */
    where?: DepartureDateWhereInput
    /**
     * Limit how many DepartureDates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DepartureDate upsert
   */
  export type DepartureDateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * The filter to search for the DepartureDate to update in case it exists.
     */
    where: DepartureDateWhereUniqueInput
    /**
     * In case the DepartureDate found by the `where` argument doesn't exist, create a new DepartureDate with this data.
     */
    create: XOR<DepartureDateCreateInput, DepartureDateUncheckedCreateInput>
    /**
     * In case the DepartureDate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepartureDateUpdateInput, DepartureDateUncheckedUpdateInput>
  }

  /**
   * DepartureDate delete
   */
  export type DepartureDateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
    /**
     * Filter which DepartureDate to delete.
     */
    where: DepartureDateWhereUniqueInput
  }

  /**
   * DepartureDate deleteMany
   */
  export type DepartureDateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DepartureDates to delete
     */
    where?: DepartureDateWhereInput
    /**
     * Limit how many DepartureDates to delete.
     */
    limit?: number
  }

  /**
   * DepartureDate without action
   */
  export type DepartureDateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartureDate
     */
    select?: DepartureDateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DepartureDate
     */
    omit?: DepartureDateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartureDateInclude<ExtArgs> | null
  }


  /**
   * Model Inclusion
   */

  export type AggregateInclusion = {
    _count: InclusionCountAggregateOutputType | null
    _min: InclusionMinAggregateOutputType | null
    _max: InclusionMaxAggregateOutputType | null
  }

  export type InclusionMinAggregateOutputType = {
    id: string | null
    category: $Enums.InclusionType | null
    title: string | null
    description: string | null
    productId: string | null
  }

  export type InclusionMaxAggregateOutputType = {
    id: string | null
    category: $Enums.InclusionType | null
    title: string | null
    description: string | null
    productId: string | null
  }

  export type InclusionCountAggregateOutputType = {
    id: number
    category: number
    title: number
    description: number
    productId: number
    _all: number
  }


  export type InclusionMinAggregateInputType = {
    id?: true
    category?: true
    title?: true
    description?: true
    productId?: true
  }

  export type InclusionMaxAggregateInputType = {
    id?: true
    category?: true
    title?: true
    description?: true
    productId?: true
  }

  export type InclusionCountAggregateInputType = {
    id?: true
    category?: true
    title?: true
    description?: true
    productId?: true
    _all?: true
  }

  export type InclusionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inclusion to aggregate.
     */
    where?: InclusionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inclusions to fetch.
     */
    orderBy?: InclusionOrderByWithRelationInput | InclusionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InclusionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inclusions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inclusions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Inclusions
    **/
    _count?: true | InclusionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InclusionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InclusionMaxAggregateInputType
  }

  export type GetInclusionAggregateType<T extends InclusionAggregateArgs> = {
        [P in keyof T & keyof AggregateInclusion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInclusion[P]>
      : GetScalarType<T[P], AggregateInclusion[P]>
  }




  export type InclusionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InclusionWhereInput
    orderBy?: InclusionOrderByWithAggregationInput | InclusionOrderByWithAggregationInput[]
    by: InclusionScalarFieldEnum[] | InclusionScalarFieldEnum
    having?: InclusionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InclusionCountAggregateInputType | true
    _min?: InclusionMinAggregateInputType
    _max?: InclusionMaxAggregateInputType
  }

  export type InclusionGroupByOutputType = {
    id: string
    category: $Enums.InclusionType
    title: string
    description: string
    productId: string
    _count: InclusionCountAggregateOutputType | null
    _min: InclusionMinAggregateOutputType | null
    _max: InclusionMaxAggregateOutputType | null
  }

  type GetInclusionGroupByPayload<T extends InclusionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InclusionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InclusionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InclusionGroupByOutputType[P]>
            : GetScalarType<T[P], InclusionGroupByOutputType[P]>
        }
      >
    >


  export type InclusionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    category?: boolean
    title?: boolean
    description?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inclusion"]>

  export type InclusionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    category?: boolean
    title?: boolean
    description?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inclusion"]>

  export type InclusionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    category?: boolean
    title?: boolean
    description?: boolean
    productId?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inclusion"]>

  export type InclusionSelectScalar = {
    id?: boolean
    category?: boolean
    title?: boolean
    description?: boolean
    productId?: boolean
  }

  export type InclusionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "category" | "title" | "description" | "productId", ExtArgs["result"]["inclusion"]>
  export type InclusionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type InclusionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type InclusionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $InclusionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Inclusion"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      category: $Enums.InclusionType
      title: string
      description: string
      productId: string
    }, ExtArgs["result"]["inclusion"]>
    composites: {}
  }

  type InclusionGetPayload<S extends boolean | null | undefined | InclusionDefaultArgs> = $Result.GetResult<Prisma.$InclusionPayload, S>

  type InclusionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InclusionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InclusionCountAggregateInputType | true
    }

  export interface InclusionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Inclusion'], meta: { name: 'Inclusion' } }
    /**
     * Find zero or one Inclusion that matches the filter.
     * @param {InclusionFindUniqueArgs} args - Arguments to find a Inclusion
     * @example
     * // Get one Inclusion
     * const inclusion = await prisma.inclusion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InclusionFindUniqueArgs>(args: SelectSubset<T, InclusionFindUniqueArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Inclusion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InclusionFindUniqueOrThrowArgs} args - Arguments to find a Inclusion
     * @example
     * // Get one Inclusion
     * const inclusion = await prisma.inclusion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InclusionFindUniqueOrThrowArgs>(args: SelectSubset<T, InclusionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inclusion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionFindFirstArgs} args - Arguments to find a Inclusion
     * @example
     * // Get one Inclusion
     * const inclusion = await prisma.inclusion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InclusionFindFirstArgs>(args?: SelectSubset<T, InclusionFindFirstArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inclusion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionFindFirstOrThrowArgs} args - Arguments to find a Inclusion
     * @example
     * // Get one Inclusion
     * const inclusion = await prisma.inclusion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InclusionFindFirstOrThrowArgs>(args?: SelectSubset<T, InclusionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Inclusions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inclusions
     * const inclusions = await prisma.inclusion.findMany()
     * 
     * // Get first 10 Inclusions
     * const inclusions = await prisma.inclusion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inclusionWithIdOnly = await prisma.inclusion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InclusionFindManyArgs>(args?: SelectSubset<T, InclusionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Inclusion.
     * @param {InclusionCreateArgs} args - Arguments to create a Inclusion.
     * @example
     * // Create one Inclusion
     * const Inclusion = await prisma.inclusion.create({
     *   data: {
     *     // ... data to create a Inclusion
     *   }
     * })
     * 
     */
    create<T extends InclusionCreateArgs>(args: SelectSubset<T, InclusionCreateArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Inclusions.
     * @param {InclusionCreateManyArgs} args - Arguments to create many Inclusions.
     * @example
     * // Create many Inclusions
     * const inclusion = await prisma.inclusion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InclusionCreateManyArgs>(args?: SelectSubset<T, InclusionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Inclusions and returns the data saved in the database.
     * @param {InclusionCreateManyAndReturnArgs} args - Arguments to create many Inclusions.
     * @example
     * // Create many Inclusions
     * const inclusion = await prisma.inclusion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Inclusions and only return the `id`
     * const inclusionWithIdOnly = await prisma.inclusion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InclusionCreateManyAndReturnArgs>(args?: SelectSubset<T, InclusionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Inclusion.
     * @param {InclusionDeleteArgs} args - Arguments to delete one Inclusion.
     * @example
     * // Delete one Inclusion
     * const Inclusion = await prisma.inclusion.delete({
     *   where: {
     *     // ... filter to delete one Inclusion
     *   }
     * })
     * 
     */
    delete<T extends InclusionDeleteArgs>(args: SelectSubset<T, InclusionDeleteArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Inclusion.
     * @param {InclusionUpdateArgs} args - Arguments to update one Inclusion.
     * @example
     * // Update one Inclusion
     * const inclusion = await prisma.inclusion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InclusionUpdateArgs>(args: SelectSubset<T, InclusionUpdateArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Inclusions.
     * @param {InclusionDeleteManyArgs} args - Arguments to filter Inclusions to delete.
     * @example
     * // Delete a few Inclusions
     * const { count } = await prisma.inclusion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InclusionDeleteManyArgs>(args?: SelectSubset<T, InclusionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inclusions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inclusions
     * const inclusion = await prisma.inclusion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InclusionUpdateManyArgs>(args: SelectSubset<T, InclusionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inclusions and returns the data updated in the database.
     * @param {InclusionUpdateManyAndReturnArgs} args - Arguments to update many Inclusions.
     * @example
     * // Update many Inclusions
     * const inclusion = await prisma.inclusion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Inclusions and only return the `id`
     * const inclusionWithIdOnly = await prisma.inclusion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InclusionUpdateManyAndReturnArgs>(args: SelectSubset<T, InclusionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Inclusion.
     * @param {InclusionUpsertArgs} args - Arguments to update or create a Inclusion.
     * @example
     * // Update or create a Inclusion
     * const inclusion = await prisma.inclusion.upsert({
     *   create: {
     *     // ... data to create a Inclusion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inclusion we want to update
     *   }
     * })
     */
    upsert<T extends InclusionUpsertArgs>(args: SelectSubset<T, InclusionUpsertArgs<ExtArgs>>): Prisma__InclusionClient<$Result.GetResult<Prisma.$InclusionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Inclusions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionCountArgs} args - Arguments to filter Inclusions to count.
     * @example
     * // Count the number of Inclusions
     * const count = await prisma.inclusion.count({
     *   where: {
     *     // ... the filter for the Inclusions we want to count
     *   }
     * })
    **/
    count<T extends InclusionCountArgs>(
      args?: Subset<T, InclusionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InclusionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Inclusion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InclusionAggregateArgs>(args: Subset<T, InclusionAggregateArgs>): Prisma.PrismaPromise<GetInclusionAggregateType<T>>

    /**
     * Group by Inclusion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InclusionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InclusionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InclusionGroupByArgs['orderBy'] }
        : { orderBy?: InclusionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InclusionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInclusionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Inclusion model
   */
  readonly fields: InclusionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Inclusion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InclusionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Inclusion model
   */
  interface InclusionFieldRefs {
    readonly id: FieldRef<"Inclusion", 'String'>
    readonly category: FieldRef<"Inclusion", 'InclusionType'>
    readonly title: FieldRef<"Inclusion", 'String'>
    readonly description: FieldRef<"Inclusion", 'String'>
    readonly productId: FieldRef<"Inclusion", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Inclusion findUnique
   */
  export type InclusionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * Filter, which Inclusion to fetch.
     */
    where: InclusionWhereUniqueInput
  }

  /**
   * Inclusion findUniqueOrThrow
   */
  export type InclusionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * Filter, which Inclusion to fetch.
     */
    where: InclusionWhereUniqueInput
  }

  /**
   * Inclusion findFirst
   */
  export type InclusionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * Filter, which Inclusion to fetch.
     */
    where?: InclusionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inclusions to fetch.
     */
    orderBy?: InclusionOrderByWithRelationInput | InclusionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inclusions.
     */
    cursor?: InclusionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inclusions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inclusions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inclusions.
     */
    distinct?: InclusionScalarFieldEnum | InclusionScalarFieldEnum[]
  }

  /**
   * Inclusion findFirstOrThrow
   */
  export type InclusionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * Filter, which Inclusion to fetch.
     */
    where?: InclusionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inclusions to fetch.
     */
    orderBy?: InclusionOrderByWithRelationInput | InclusionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inclusions.
     */
    cursor?: InclusionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inclusions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inclusions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inclusions.
     */
    distinct?: InclusionScalarFieldEnum | InclusionScalarFieldEnum[]
  }

  /**
   * Inclusion findMany
   */
  export type InclusionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * Filter, which Inclusions to fetch.
     */
    where?: InclusionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inclusions to fetch.
     */
    orderBy?: InclusionOrderByWithRelationInput | InclusionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Inclusions.
     */
    cursor?: InclusionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inclusions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inclusions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inclusions.
     */
    distinct?: InclusionScalarFieldEnum | InclusionScalarFieldEnum[]
  }

  /**
   * Inclusion create
   */
  export type InclusionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * The data needed to create a Inclusion.
     */
    data: XOR<InclusionCreateInput, InclusionUncheckedCreateInput>
  }

  /**
   * Inclusion createMany
   */
  export type InclusionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Inclusions.
     */
    data: InclusionCreateManyInput | InclusionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inclusion createManyAndReturn
   */
  export type InclusionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * The data used to create many Inclusions.
     */
    data: InclusionCreateManyInput | InclusionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inclusion update
   */
  export type InclusionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * The data needed to update a Inclusion.
     */
    data: XOR<InclusionUpdateInput, InclusionUncheckedUpdateInput>
    /**
     * Choose, which Inclusion to update.
     */
    where: InclusionWhereUniqueInput
  }

  /**
   * Inclusion updateMany
   */
  export type InclusionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Inclusions.
     */
    data: XOR<InclusionUpdateManyMutationInput, InclusionUncheckedUpdateManyInput>
    /**
     * Filter which Inclusions to update
     */
    where?: InclusionWhereInput
    /**
     * Limit how many Inclusions to update.
     */
    limit?: number
  }

  /**
   * Inclusion updateManyAndReturn
   */
  export type InclusionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * The data used to update Inclusions.
     */
    data: XOR<InclusionUpdateManyMutationInput, InclusionUncheckedUpdateManyInput>
    /**
     * Filter which Inclusions to update
     */
    where?: InclusionWhereInput
    /**
     * Limit how many Inclusions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inclusion upsert
   */
  export type InclusionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * The filter to search for the Inclusion to update in case it exists.
     */
    where: InclusionWhereUniqueInput
    /**
     * In case the Inclusion found by the `where` argument doesn't exist, create a new Inclusion with this data.
     */
    create: XOR<InclusionCreateInput, InclusionUncheckedCreateInput>
    /**
     * In case the Inclusion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InclusionUpdateInput, InclusionUncheckedUpdateInput>
  }

  /**
   * Inclusion delete
   */
  export type InclusionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
    /**
     * Filter which Inclusion to delete.
     */
    where: InclusionWhereUniqueInput
  }

  /**
   * Inclusion deleteMany
   */
  export type InclusionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inclusions to delete
     */
    where?: InclusionWhereInput
    /**
     * Limit how many Inclusions to delete.
     */
    limit?: number
  }

  /**
   * Inclusion without action
   */
  export type InclusionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inclusion
     */
    select?: InclusionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inclusion
     */
    omit?: InclusionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InclusionInclude<ExtArgs> | null
  }


  /**
   * Model State
   */

  export type AggregateState = {
    _count: StateCountAggregateOutputType | null
    _min: StateMinAggregateOutputType | null
    _max: StateMaxAggregateOutputType | null
  }

  export type StateMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    image: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type StateMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    image: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type StateCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    image: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type StateMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type StateMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type StateCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type StateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which State to aggregate.
     */
    where?: StateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of States to fetch.
     */
    orderBy?: StateOrderByWithRelationInput | StateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` States from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` States.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned States
    **/
    _count?: true | StateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StateMaxAggregateInputType
  }

  export type GetStateAggregateType<T extends StateAggregateArgs> = {
        [P in keyof T & keyof AggregateState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateState[P]>
      : GetScalarType<T[P], AggregateState[P]>
  }




  export type StateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StateWhereInput
    orderBy?: StateOrderByWithAggregationInput | StateOrderByWithAggregationInput[]
    by: StateScalarFieldEnum[] | StateScalarFieldEnum
    having?: StateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StateCountAggregateInputType | true
    _min?: StateMinAggregateInputType
    _max?: StateMaxAggregateInputType
  }

  export type StateGroupByOutputType = {
    id: string
    name: string
    slug: string
    image: string | null
    description: string | null
    createdAt: Date
    updatedAt: Date
    _count: StateCountAggregateOutputType | null
    _min: StateMinAggregateOutputType | null
    _max: StateMaxAggregateOutputType | null
  }

  type GetStateGroupByPayload<T extends StateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StateGroupByOutputType[P]>
            : GetScalarType<T[P], StateGroupByOutputType[P]>
        }
      >
    >


  export type StateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    cities?: boolean | State$citiesArgs<ExtArgs>
    products?: boolean | State$productsArgs<ExtArgs>
    _count?: boolean | StateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["state"]>

  export type StateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["state"]>

  export type StateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["state"]>

  export type StateSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type StateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "image" | "description" | "createdAt" | "updatedAt", ExtArgs["result"]["state"]>
  export type StateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cities?: boolean | State$citiesArgs<ExtArgs>
    products?: boolean | State$productsArgs<ExtArgs>
    _count?: boolean | StateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type StateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $StatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "State"
    objects: {
      cities: Prisma.$CityPayload<ExtArgs>[]
      products: Prisma.$ProductStatePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
      image: string | null
      description: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["state"]>
    composites: {}
  }

  type StateGetPayload<S extends boolean | null | undefined | StateDefaultArgs> = $Result.GetResult<Prisma.$StatePayload, S>

  type StateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StateCountAggregateInputType | true
    }

  export interface StateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['State'], meta: { name: 'State' } }
    /**
     * Find zero or one State that matches the filter.
     * @param {StateFindUniqueArgs} args - Arguments to find a State
     * @example
     * // Get one State
     * const state = await prisma.state.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StateFindUniqueArgs>(args: SelectSubset<T, StateFindUniqueArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one State that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StateFindUniqueOrThrowArgs} args - Arguments to find a State
     * @example
     * // Get one State
     * const state = await prisma.state.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StateFindUniqueOrThrowArgs>(args: SelectSubset<T, StateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first State that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateFindFirstArgs} args - Arguments to find a State
     * @example
     * // Get one State
     * const state = await prisma.state.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StateFindFirstArgs>(args?: SelectSubset<T, StateFindFirstArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first State that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateFindFirstOrThrowArgs} args - Arguments to find a State
     * @example
     * // Get one State
     * const state = await prisma.state.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StateFindFirstOrThrowArgs>(args?: SelectSubset<T, StateFindFirstOrThrowArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more States that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all States
     * const states = await prisma.state.findMany()
     * 
     * // Get first 10 States
     * const states = await prisma.state.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const stateWithIdOnly = await prisma.state.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StateFindManyArgs>(args?: SelectSubset<T, StateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a State.
     * @param {StateCreateArgs} args - Arguments to create a State.
     * @example
     * // Create one State
     * const State = await prisma.state.create({
     *   data: {
     *     // ... data to create a State
     *   }
     * })
     * 
     */
    create<T extends StateCreateArgs>(args: SelectSubset<T, StateCreateArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many States.
     * @param {StateCreateManyArgs} args - Arguments to create many States.
     * @example
     * // Create many States
     * const state = await prisma.state.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StateCreateManyArgs>(args?: SelectSubset<T, StateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many States and returns the data saved in the database.
     * @param {StateCreateManyAndReturnArgs} args - Arguments to create many States.
     * @example
     * // Create many States
     * const state = await prisma.state.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many States and only return the `id`
     * const stateWithIdOnly = await prisma.state.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StateCreateManyAndReturnArgs>(args?: SelectSubset<T, StateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a State.
     * @param {StateDeleteArgs} args - Arguments to delete one State.
     * @example
     * // Delete one State
     * const State = await prisma.state.delete({
     *   where: {
     *     // ... filter to delete one State
     *   }
     * })
     * 
     */
    delete<T extends StateDeleteArgs>(args: SelectSubset<T, StateDeleteArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one State.
     * @param {StateUpdateArgs} args - Arguments to update one State.
     * @example
     * // Update one State
     * const state = await prisma.state.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StateUpdateArgs>(args: SelectSubset<T, StateUpdateArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more States.
     * @param {StateDeleteManyArgs} args - Arguments to filter States to delete.
     * @example
     * // Delete a few States
     * const { count } = await prisma.state.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StateDeleteManyArgs>(args?: SelectSubset<T, StateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more States.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many States
     * const state = await prisma.state.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StateUpdateManyArgs>(args: SelectSubset<T, StateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more States and returns the data updated in the database.
     * @param {StateUpdateManyAndReturnArgs} args - Arguments to update many States.
     * @example
     * // Update many States
     * const state = await prisma.state.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more States and only return the `id`
     * const stateWithIdOnly = await prisma.state.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StateUpdateManyAndReturnArgs>(args: SelectSubset<T, StateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one State.
     * @param {StateUpsertArgs} args - Arguments to update or create a State.
     * @example
     * // Update or create a State
     * const state = await prisma.state.upsert({
     *   create: {
     *     // ... data to create a State
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the State we want to update
     *   }
     * })
     */
    upsert<T extends StateUpsertArgs>(args: SelectSubset<T, StateUpsertArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of States.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateCountArgs} args - Arguments to filter States to count.
     * @example
     * // Count the number of States
     * const count = await prisma.state.count({
     *   where: {
     *     // ... the filter for the States we want to count
     *   }
     * })
    **/
    count<T extends StateCountArgs>(
      args?: Subset<T, StateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a State.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StateAggregateArgs>(args: Subset<T, StateAggregateArgs>): Prisma.PrismaPromise<GetStateAggregateType<T>>

    /**
     * Group by State.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StateGroupByArgs['orderBy'] }
        : { orderBy?: StateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the State model
   */
  readonly fields: StateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for State.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cities<T extends State$citiesArgs<ExtArgs> = {}>(args?: Subset<T, State$citiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    products<T extends State$productsArgs<ExtArgs> = {}>(args?: Subset<T, State$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the State model
   */
  interface StateFieldRefs {
    readonly id: FieldRef<"State", 'String'>
    readonly name: FieldRef<"State", 'String'>
    readonly slug: FieldRef<"State", 'String'>
    readonly image: FieldRef<"State", 'String'>
    readonly description: FieldRef<"State", 'String'>
    readonly createdAt: FieldRef<"State", 'DateTime'>
    readonly updatedAt: FieldRef<"State", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * State findUnique
   */
  export type StateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * Filter, which State to fetch.
     */
    where: StateWhereUniqueInput
  }

  /**
   * State findUniqueOrThrow
   */
  export type StateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * Filter, which State to fetch.
     */
    where: StateWhereUniqueInput
  }

  /**
   * State findFirst
   */
  export type StateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * Filter, which State to fetch.
     */
    where?: StateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of States to fetch.
     */
    orderBy?: StateOrderByWithRelationInput | StateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for States.
     */
    cursor?: StateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` States from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` States.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of States.
     */
    distinct?: StateScalarFieldEnum | StateScalarFieldEnum[]
  }

  /**
   * State findFirstOrThrow
   */
  export type StateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * Filter, which State to fetch.
     */
    where?: StateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of States to fetch.
     */
    orderBy?: StateOrderByWithRelationInput | StateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for States.
     */
    cursor?: StateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` States from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` States.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of States.
     */
    distinct?: StateScalarFieldEnum | StateScalarFieldEnum[]
  }

  /**
   * State findMany
   */
  export type StateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * Filter, which States to fetch.
     */
    where?: StateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of States to fetch.
     */
    orderBy?: StateOrderByWithRelationInput | StateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing States.
     */
    cursor?: StateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` States from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` States.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of States.
     */
    distinct?: StateScalarFieldEnum | StateScalarFieldEnum[]
  }

  /**
   * State create
   */
  export type StateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * The data needed to create a State.
     */
    data: XOR<StateCreateInput, StateUncheckedCreateInput>
  }

  /**
   * State createMany
   */
  export type StateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many States.
     */
    data: StateCreateManyInput | StateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * State createManyAndReturn
   */
  export type StateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * The data used to create many States.
     */
    data: StateCreateManyInput | StateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * State update
   */
  export type StateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * The data needed to update a State.
     */
    data: XOR<StateUpdateInput, StateUncheckedUpdateInput>
    /**
     * Choose, which State to update.
     */
    where: StateWhereUniqueInput
  }

  /**
   * State updateMany
   */
  export type StateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update States.
     */
    data: XOR<StateUpdateManyMutationInput, StateUncheckedUpdateManyInput>
    /**
     * Filter which States to update
     */
    where?: StateWhereInput
    /**
     * Limit how many States to update.
     */
    limit?: number
  }

  /**
   * State updateManyAndReturn
   */
  export type StateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * The data used to update States.
     */
    data: XOR<StateUpdateManyMutationInput, StateUncheckedUpdateManyInput>
    /**
     * Filter which States to update
     */
    where?: StateWhereInput
    /**
     * Limit how many States to update.
     */
    limit?: number
  }

  /**
   * State upsert
   */
  export type StateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * The filter to search for the State to update in case it exists.
     */
    where: StateWhereUniqueInput
    /**
     * In case the State found by the `where` argument doesn't exist, create a new State with this data.
     */
    create: XOR<StateCreateInput, StateUncheckedCreateInput>
    /**
     * In case the State was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StateUpdateInput, StateUncheckedUpdateInput>
  }

  /**
   * State delete
   */
  export type StateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
    /**
     * Filter which State to delete.
     */
    where: StateWhereUniqueInput
  }

  /**
   * State deleteMany
   */
  export type StateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which States to delete
     */
    where?: StateWhereInput
    /**
     * Limit how many States to delete.
     */
    limit?: number
  }

  /**
   * State.cities
   */
  export type State$citiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    where?: CityWhereInput
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    cursor?: CityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * State.products
   */
  export type State$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    where?: ProductStateWhereInput
    orderBy?: ProductStateOrderByWithRelationInput | ProductStateOrderByWithRelationInput[]
    cursor?: ProductStateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductStateScalarFieldEnum | ProductStateScalarFieldEnum[]
  }

  /**
   * State without action
   */
  export type StateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the State
     */
    select?: StateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the State
     */
    omit?: StateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StateInclude<ExtArgs> | null
  }


  /**
   * Model City
   */

  export type AggregateCity = {
    _count: CityCountAggregateOutputType | null
    _min: CityMinAggregateOutputType | null
    _max: CityMaxAggregateOutputType | null
  }

  export type CityMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    stateId: string | null
    image: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CityMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    stateId: string | null
    image: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CityCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    stateId: number
    image: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CityMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    stateId?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CityMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    stateId?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CityCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    stateId?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which City to aggregate.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Cities
    **/
    _count?: true | CityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CityMaxAggregateInputType
  }

  export type GetCityAggregateType<T extends CityAggregateArgs> = {
        [P in keyof T & keyof AggregateCity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCity[P]>
      : GetScalarType<T[P], AggregateCity[P]>
  }




  export type CityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CityWhereInput
    orderBy?: CityOrderByWithAggregationInput | CityOrderByWithAggregationInput[]
    by: CityScalarFieldEnum[] | CityScalarFieldEnum
    having?: CityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CityCountAggregateInputType | true
    _min?: CityMinAggregateInputType
    _max?: CityMaxAggregateInputType
  }

  export type CityGroupByOutputType = {
    id: string
    name: string
    slug: string
    stateId: string
    image: string | null
    description: string | null
    createdAt: Date
    updatedAt: Date
    _count: CityCountAggregateOutputType | null
    _min: CityMinAggregateOutputType | null
    _max: CityMaxAggregateOutputType | null
  }

  type GetCityGroupByPayload<T extends CityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CityGroupByOutputType[P]>
            : GetScalarType<T[P], CityGroupByOutputType[P]>
        }
      >
    >


  export type CitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    stateId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    state?: boolean | StateDefaultArgs<ExtArgs>
    spots?: boolean | City$spotsArgs<ExtArgs>
    products?: boolean | City$productsArgs<ExtArgs>
    _count?: boolean | CityCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["city"]>

  export type CitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    stateId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    state?: boolean | StateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["city"]>

  export type CitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    stateId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    state?: boolean | StateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["city"]>

  export type CitySelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    stateId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "stateId" | "image" | "description" | "createdAt" | "updatedAt", ExtArgs["result"]["city"]>
  export type CityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    state?: boolean | StateDefaultArgs<ExtArgs>
    spots?: boolean | City$spotsArgs<ExtArgs>
    products?: boolean | City$productsArgs<ExtArgs>
    _count?: boolean | CityCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    state?: boolean | StateDefaultArgs<ExtArgs>
  }
  export type CityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    state?: boolean | StateDefaultArgs<ExtArgs>
  }

  export type $CityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "City"
    objects: {
      state: Prisma.$StatePayload<ExtArgs>
      spots: Prisma.$TouristSpotPayload<ExtArgs>[]
      products: Prisma.$ProductCityPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
      stateId: string
      image: string | null
      description: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["city"]>
    composites: {}
  }

  type CityGetPayload<S extends boolean | null | undefined | CityDefaultArgs> = $Result.GetResult<Prisma.$CityPayload, S>

  type CityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CityCountAggregateInputType | true
    }

  export interface CityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['City'], meta: { name: 'City' } }
    /**
     * Find zero or one City that matches the filter.
     * @param {CityFindUniqueArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CityFindUniqueArgs>(args: SelectSubset<T, CityFindUniqueArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one City that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CityFindUniqueOrThrowArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CityFindUniqueOrThrowArgs>(args: SelectSubset<T, CityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first City that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityFindFirstArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CityFindFirstArgs>(args?: SelectSubset<T, CityFindFirstArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first City that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityFindFirstOrThrowArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CityFindFirstOrThrowArgs>(args?: SelectSubset<T, CityFindFirstOrThrowArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Cities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Cities
     * const cities = await prisma.city.findMany()
     * 
     * // Get first 10 Cities
     * const cities = await prisma.city.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cityWithIdOnly = await prisma.city.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CityFindManyArgs>(args?: SelectSubset<T, CityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a City.
     * @param {CityCreateArgs} args - Arguments to create a City.
     * @example
     * // Create one City
     * const City = await prisma.city.create({
     *   data: {
     *     // ... data to create a City
     *   }
     * })
     * 
     */
    create<T extends CityCreateArgs>(args: SelectSubset<T, CityCreateArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Cities.
     * @param {CityCreateManyArgs} args - Arguments to create many Cities.
     * @example
     * // Create many Cities
     * const city = await prisma.city.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CityCreateManyArgs>(args?: SelectSubset<T, CityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Cities and returns the data saved in the database.
     * @param {CityCreateManyAndReturnArgs} args - Arguments to create many Cities.
     * @example
     * // Create many Cities
     * const city = await prisma.city.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Cities and only return the `id`
     * const cityWithIdOnly = await prisma.city.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CityCreateManyAndReturnArgs>(args?: SelectSubset<T, CityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a City.
     * @param {CityDeleteArgs} args - Arguments to delete one City.
     * @example
     * // Delete one City
     * const City = await prisma.city.delete({
     *   where: {
     *     // ... filter to delete one City
     *   }
     * })
     * 
     */
    delete<T extends CityDeleteArgs>(args: SelectSubset<T, CityDeleteArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one City.
     * @param {CityUpdateArgs} args - Arguments to update one City.
     * @example
     * // Update one City
     * const city = await prisma.city.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CityUpdateArgs>(args: SelectSubset<T, CityUpdateArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Cities.
     * @param {CityDeleteManyArgs} args - Arguments to filter Cities to delete.
     * @example
     * // Delete a few Cities
     * const { count } = await prisma.city.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CityDeleteManyArgs>(args?: SelectSubset<T, CityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Cities
     * const city = await prisma.city.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CityUpdateManyArgs>(args: SelectSubset<T, CityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cities and returns the data updated in the database.
     * @param {CityUpdateManyAndReturnArgs} args - Arguments to update many Cities.
     * @example
     * // Update many Cities
     * const city = await prisma.city.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Cities and only return the `id`
     * const cityWithIdOnly = await prisma.city.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CityUpdateManyAndReturnArgs>(args: SelectSubset<T, CityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one City.
     * @param {CityUpsertArgs} args - Arguments to update or create a City.
     * @example
     * // Update or create a City
     * const city = await prisma.city.upsert({
     *   create: {
     *     // ... data to create a City
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the City we want to update
     *   }
     * })
     */
    upsert<T extends CityUpsertArgs>(args: SelectSubset<T, CityUpsertArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Cities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityCountArgs} args - Arguments to filter Cities to count.
     * @example
     * // Count the number of Cities
     * const count = await prisma.city.count({
     *   where: {
     *     // ... the filter for the Cities we want to count
     *   }
     * })
    **/
    count<T extends CityCountArgs>(
      args?: Subset<T, CityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a City.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CityAggregateArgs>(args: Subset<T, CityAggregateArgs>): Prisma.PrismaPromise<GetCityAggregateType<T>>

    /**
     * Group by City.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CityGroupByArgs['orderBy'] }
        : { orderBy?: CityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the City model
   */
  readonly fields: CityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for City.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    state<T extends StateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StateDefaultArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    spots<T extends City$spotsArgs<ExtArgs> = {}>(args?: Subset<T, City$spotsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    products<T extends City$productsArgs<ExtArgs> = {}>(args?: Subset<T, City$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the City model
   */
  interface CityFieldRefs {
    readonly id: FieldRef<"City", 'String'>
    readonly name: FieldRef<"City", 'String'>
    readonly slug: FieldRef<"City", 'String'>
    readonly stateId: FieldRef<"City", 'String'>
    readonly image: FieldRef<"City", 'String'>
    readonly description: FieldRef<"City", 'String'>
    readonly createdAt: FieldRef<"City", 'DateTime'>
    readonly updatedAt: FieldRef<"City", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * City findUnique
   */
  export type CityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City findUniqueOrThrow
   */
  export type CityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City findFirst
   */
  export type CityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cities.
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cities.
     */
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * City findFirstOrThrow
   */
  export type CityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cities.
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cities.
     */
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * City findMany
   */
  export type CityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which Cities to fetch.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Cities.
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cities.
     */
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * City create
   */
  export type CityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * The data needed to create a City.
     */
    data: XOR<CityCreateInput, CityUncheckedCreateInput>
  }

  /**
   * City createMany
   */
  export type CityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Cities.
     */
    data: CityCreateManyInput | CityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * City createManyAndReturn
   */
  export type CityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * The data used to create many Cities.
     */
    data: CityCreateManyInput | CityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * City update
   */
  export type CityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * The data needed to update a City.
     */
    data: XOR<CityUpdateInput, CityUncheckedUpdateInput>
    /**
     * Choose, which City to update.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City updateMany
   */
  export type CityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Cities.
     */
    data: XOR<CityUpdateManyMutationInput, CityUncheckedUpdateManyInput>
    /**
     * Filter which Cities to update
     */
    where?: CityWhereInput
    /**
     * Limit how many Cities to update.
     */
    limit?: number
  }

  /**
   * City updateManyAndReturn
   */
  export type CityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * The data used to update Cities.
     */
    data: XOR<CityUpdateManyMutationInput, CityUncheckedUpdateManyInput>
    /**
     * Filter which Cities to update
     */
    where?: CityWhereInput
    /**
     * Limit how many Cities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * City upsert
   */
  export type CityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * The filter to search for the City to update in case it exists.
     */
    where: CityWhereUniqueInput
    /**
     * In case the City found by the `where` argument doesn't exist, create a new City with this data.
     */
    create: XOR<CityCreateInput, CityUncheckedCreateInput>
    /**
     * In case the City was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CityUpdateInput, CityUncheckedUpdateInput>
  }

  /**
   * City delete
   */
  export type CityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter which City to delete.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City deleteMany
   */
  export type CityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cities to delete
     */
    where?: CityWhereInput
    /**
     * Limit how many Cities to delete.
     */
    limit?: number
  }

  /**
   * City.spots
   */
  export type City$spotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    where?: TouristSpotWhereInput
    orderBy?: TouristSpotOrderByWithRelationInput | TouristSpotOrderByWithRelationInput[]
    cursor?: TouristSpotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TouristSpotScalarFieldEnum | TouristSpotScalarFieldEnum[]
  }

  /**
   * City.products
   */
  export type City$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    where?: ProductCityWhereInput
    orderBy?: ProductCityOrderByWithRelationInput | ProductCityOrderByWithRelationInput[]
    cursor?: ProductCityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductCityScalarFieldEnum | ProductCityScalarFieldEnum[]
  }

  /**
   * City without action
   */
  export type CityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the City
     */
    omit?: CityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
  }


  /**
   * Model TouristSpot
   */

  export type AggregateTouristSpot = {
    _count: TouristSpotCountAggregateOutputType | null
    _min: TouristSpotMinAggregateOutputType | null
    _max: TouristSpotMaxAggregateOutputType | null
  }

  export type TouristSpotMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    cityId: string | null
    image: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TouristSpotMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    cityId: string | null
    image: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TouristSpotCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    cityId: number
    image: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TouristSpotMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    cityId?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TouristSpotMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    cityId?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TouristSpotCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    cityId?: true
    image?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TouristSpotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TouristSpot to aggregate.
     */
    where?: TouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TouristSpots to fetch.
     */
    orderBy?: TouristSpotOrderByWithRelationInput | TouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TouristSpots
    **/
    _count?: true | TouristSpotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TouristSpotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TouristSpotMaxAggregateInputType
  }

  export type GetTouristSpotAggregateType<T extends TouristSpotAggregateArgs> = {
        [P in keyof T & keyof AggregateTouristSpot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTouristSpot[P]>
      : GetScalarType<T[P], AggregateTouristSpot[P]>
  }




  export type TouristSpotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TouristSpotWhereInput
    orderBy?: TouristSpotOrderByWithAggregationInput | TouristSpotOrderByWithAggregationInput[]
    by: TouristSpotScalarFieldEnum[] | TouristSpotScalarFieldEnum
    having?: TouristSpotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TouristSpotCountAggregateInputType | true
    _min?: TouristSpotMinAggregateInputType
    _max?: TouristSpotMaxAggregateInputType
  }

  export type TouristSpotGroupByOutputType = {
    id: string
    name: string
    slug: string
    cityId: string
    image: string | null
    description: string | null
    createdAt: Date
    updatedAt: Date
    _count: TouristSpotCountAggregateOutputType | null
    _min: TouristSpotMinAggregateOutputType | null
    _max: TouristSpotMaxAggregateOutputType | null
  }

  type GetTouristSpotGroupByPayload<T extends TouristSpotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TouristSpotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TouristSpotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TouristSpotGroupByOutputType[P]>
            : GetScalarType<T[P], TouristSpotGroupByOutputType[P]>
        }
      >
    >


  export type TouristSpotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    cityId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
    products?: boolean | TouristSpot$productsArgs<ExtArgs>
    _count?: boolean | TouristSpotCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["touristSpot"]>

  export type TouristSpotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    cityId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["touristSpot"]>

  export type TouristSpotSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    cityId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["touristSpot"]>

  export type TouristSpotSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    cityId?: boolean
    image?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TouristSpotOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "cityId" | "image" | "description" | "createdAt" | "updatedAt", ExtArgs["result"]["touristSpot"]>
  export type TouristSpotInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
    products?: boolean | TouristSpot$productsArgs<ExtArgs>
    _count?: boolean | TouristSpotCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TouristSpotIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
  }
  export type TouristSpotIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
  }

  export type $TouristSpotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TouristSpot"
    objects: {
      city: Prisma.$CityPayload<ExtArgs>
      products: Prisma.$ProductTouristSpotPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
      cityId: string
      image: string | null
      description: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["touristSpot"]>
    composites: {}
  }

  type TouristSpotGetPayload<S extends boolean | null | undefined | TouristSpotDefaultArgs> = $Result.GetResult<Prisma.$TouristSpotPayload, S>

  type TouristSpotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TouristSpotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TouristSpotCountAggregateInputType | true
    }

  export interface TouristSpotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TouristSpot'], meta: { name: 'TouristSpot' } }
    /**
     * Find zero or one TouristSpot that matches the filter.
     * @param {TouristSpotFindUniqueArgs} args - Arguments to find a TouristSpot
     * @example
     * // Get one TouristSpot
     * const touristSpot = await prisma.touristSpot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TouristSpotFindUniqueArgs>(args: SelectSubset<T, TouristSpotFindUniqueArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TouristSpot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TouristSpotFindUniqueOrThrowArgs} args - Arguments to find a TouristSpot
     * @example
     * // Get one TouristSpot
     * const touristSpot = await prisma.touristSpot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TouristSpotFindUniqueOrThrowArgs>(args: SelectSubset<T, TouristSpotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TouristSpot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotFindFirstArgs} args - Arguments to find a TouristSpot
     * @example
     * // Get one TouristSpot
     * const touristSpot = await prisma.touristSpot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TouristSpotFindFirstArgs>(args?: SelectSubset<T, TouristSpotFindFirstArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TouristSpot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotFindFirstOrThrowArgs} args - Arguments to find a TouristSpot
     * @example
     * // Get one TouristSpot
     * const touristSpot = await prisma.touristSpot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TouristSpotFindFirstOrThrowArgs>(args?: SelectSubset<T, TouristSpotFindFirstOrThrowArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TouristSpots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TouristSpots
     * const touristSpots = await prisma.touristSpot.findMany()
     * 
     * // Get first 10 TouristSpots
     * const touristSpots = await prisma.touristSpot.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const touristSpotWithIdOnly = await prisma.touristSpot.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TouristSpotFindManyArgs>(args?: SelectSubset<T, TouristSpotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TouristSpot.
     * @param {TouristSpotCreateArgs} args - Arguments to create a TouristSpot.
     * @example
     * // Create one TouristSpot
     * const TouristSpot = await prisma.touristSpot.create({
     *   data: {
     *     // ... data to create a TouristSpot
     *   }
     * })
     * 
     */
    create<T extends TouristSpotCreateArgs>(args: SelectSubset<T, TouristSpotCreateArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TouristSpots.
     * @param {TouristSpotCreateManyArgs} args - Arguments to create many TouristSpots.
     * @example
     * // Create many TouristSpots
     * const touristSpot = await prisma.touristSpot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TouristSpotCreateManyArgs>(args?: SelectSubset<T, TouristSpotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TouristSpots and returns the data saved in the database.
     * @param {TouristSpotCreateManyAndReturnArgs} args - Arguments to create many TouristSpots.
     * @example
     * // Create many TouristSpots
     * const touristSpot = await prisma.touristSpot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TouristSpots and only return the `id`
     * const touristSpotWithIdOnly = await prisma.touristSpot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TouristSpotCreateManyAndReturnArgs>(args?: SelectSubset<T, TouristSpotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TouristSpot.
     * @param {TouristSpotDeleteArgs} args - Arguments to delete one TouristSpot.
     * @example
     * // Delete one TouristSpot
     * const TouristSpot = await prisma.touristSpot.delete({
     *   where: {
     *     // ... filter to delete one TouristSpot
     *   }
     * })
     * 
     */
    delete<T extends TouristSpotDeleteArgs>(args: SelectSubset<T, TouristSpotDeleteArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TouristSpot.
     * @param {TouristSpotUpdateArgs} args - Arguments to update one TouristSpot.
     * @example
     * // Update one TouristSpot
     * const touristSpot = await prisma.touristSpot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TouristSpotUpdateArgs>(args: SelectSubset<T, TouristSpotUpdateArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TouristSpots.
     * @param {TouristSpotDeleteManyArgs} args - Arguments to filter TouristSpots to delete.
     * @example
     * // Delete a few TouristSpots
     * const { count } = await prisma.touristSpot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TouristSpotDeleteManyArgs>(args?: SelectSubset<T, TouristSpotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TouristSpots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TouristSpots
     * const touristSpot = await prisma.touristSpot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TouristSpotUpdateManyArgs>(args: SelectSubset<T, TouristSpotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TouristSpots and returns the data updated in the database.
     * @param {TouristSpotUpdateManyAndReturnArgs} args - Arguments to update many TouristSpots.
     * @example
     * // Update many TouristSpots
     * const touristSpot = await prisma.touristSpot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TouristSpots and only return the `id`
     * const touristSpotWithIdOnly = await prisma.touristSpot.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TouristSpotUpdateManyAndReturnArgs>(args: SelectSubset<T, TouristSpotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TouristSpot.
     * @param {TouristSpotUpsertArgs} args - Arguments to update or create a TouristSpot.
     * @example
     * // Update or create a TouristSpot
     * const touristSpot = await prisma.touristSpot.upsert({
     *   create: {
     *     // ... data to create a TouristSpot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TouristSpot we want to update
     *   }
     * })
     */
    upsert<T extends TouristSpotUpsertArgs>(args: SelectSubset<T, TouristSpotUpsertArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TouristSpots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotCountArgs} args - Arguments to filter TouristSpots to count.
     * @example
     * // Count the number of TouristSpots
     * const count = await prisma.touristSpot.count({
     *   where: {
     *     // ... the filter for the TouristSpots we want to count
     *   }
     * })
    **/
    count<T extends TouristSpotCountArgs>(
      args?: Subset<T, TouristSpotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TouristSpotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TouristSpot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TouristSpotAggregateArgs>(args: Subset<T, TouristSpotAggregateArgs>): Prisma.PrismaPromise<GetTouristSpotAggregateType<T>>

    /**
     * Group by TouristSpot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TouristSpotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TouristSpotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TouristSpotGroupByArgs['orderBy'] }
        : { orderBy?: TouristSpotGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TouristSpotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTouristSpotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TouristSpot model
   */
  readonly fields: TouristSpotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TouristSpot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TouristSpotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    city<T extends CityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CityDefaultArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    products<T extends TouristSpot$productsArgs<ExtArgs> = {}>(args?: Subset<T, TouristSpot$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TouristSpot model
   */
  interface TouristSpotFieldRefs {
    readonly id: FieldRef<"TouristSpot", 'String'>
    readonly name: FieldRef<"TouristSpot", 'String'>
    readonly slug: FieldRef<"TouristSpot", 'String'>
    readonly cityId: FieldRef<"TouristSpot", 'String'>
    readonly image: FieldRef<"TouristSpot", 'String'>
    readonly description: FieldRef<"TouristSpot", 'String'>
    readonly createdAt: FieldRef<"TouristSpot", 'DateTime'>
    readonly updatedAt: FieldRef<"TouristSpot", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TouristSpot findUnique
   */
  export type TouristSpotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which TouristSpot to fetch.
     */
    where: TouristSpotWhereUniqueInput
  }

  /**
   * TouristSpot findUniqueOrThrow
   */
  export type TouristSpotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which TouristSpot to fetch.
     */
    where: TouristSpotWhereUniqueInput
  }

  /**
   * TouristSpot findFirst
   */
  export type TouristSpotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which TouristSpot to fetch.
     */
    where?: TouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TouristSpots to fetch.
     */
    orderBy?: TouristSpotOrderByWithRelationInput | TouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TouristSpots.
     */
    cursor?: TouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TouristSpots.
     */
    distinct?: TouristSpotScalarFieldEnum | TouristSpotScalarFieldEnum[]
  }

  /**
   * TouristSpot findFirstOrThrow
   */
  export type TouristSpotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which TouristSpot to fetch.
     */
    where?: TouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TouristSpots to fetch.
     */
    orderBy?: TouristSpotOrderByWithRelationInput | TouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TouristSpots.
     */
    cursor?: TouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TouristSpots.
     */
    distinct?: TouristSpotScalarFieldEnum | TouristSpotScalarFieldEnum[]
  }

  /**
   * TouristSpot findMany
   */
  export type TouristSpotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which TouristSpots to fetch.
     */
    where?: TouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TouristSpots to fetch.
     */
    orderBy?: TouristSpotOrderByWithRelationInput | TouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TouristSpots.
     */
    cursor?: TouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TouristSpots.
     */
    distinct?: TouristSpotScalarFieldEnum | TouristSpotScalarFieldEnum[]
  }

  /**
   * TouristSpot create
   */
  export type TouristSpotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * The data needed to create a TouristSpot.
     */
    data: XOR<TouristSpotCreateInput, TouristSpotUncheckedCreateInput>
  }

  /**
   * TouristSpot createMany
   */
  export type TouristSpotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TouristSpots.
     */
    data: TouristSpotCreateManyInput | TouristSpotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TouristSpot createManyAndReturn
   */
  export type TouristSpotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * The data used to create many TouristSpots.
     */
    data: TouristSpotCreateManyInput | TouristSpotCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TouristSpot update
   */
  export type TouristSpotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * The data needed to update a TouristSpot.
     */
    data: XOR<TouristSpotUpdateInput, TouristSpotUncheckedUpdateInput>
    /**
     * Choose, which TouristSpot to update.
     */
    where: TouristSpotWhereUniqueInput
  }

  /**
   * TouristSpot updateMany
   */
  export type TouristSpotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TouristSpots.
     */
    data: XOR<TouristSpotUpdateManyMutationInput, TouristSpotUncheckedUpdateManyInput>
    /**
     * Filter which TouristSpots to update
     */
    where?: TouristSpotWhereInput
    /**
     * Limit how many TouristSpots to update.
     */
    limit?: number
  }

  /**
   * TouristSpot updateManyAndReturn
   */
  export type TouristSpotUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * The data used to update TouristSpots.
     */
    data: XOR<TouristSpotUpdateManyMutationInput, TouristSpotUncheckedUpdateManyInput>
    /**
     * Filter which TouristSpots to update
     */
    where?: TouristSpotWhereInput
    /**
     * Limit how many TouristSpots to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TouristSpot upsert
   */
  export type TouristSpotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * The filter to search for the TouristSpot to update in case it exists.
     */
    where: TouristSpotWhereUniqueInput
    /**
     * In case the TouristSpot found by the `where` argument doesn't exist, create a new TouristSpot with this data.
     */
    create: XOR<TouristSpotCreateInput, TouristSpotUncheckedCreateInput>
    /**
     * In case the TouristSpot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TouristSpotUpdateInput, TouristSpotUncheckedUpdateInput>
  }

  /**
   * TouristSpot delete
   */
  export type TouristSpotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
    /**
     * Filter which TouristSpot to delete.
     */
    where: TouristSpotWhereUniqueInput
  }

  /**
   * TouristSpot deleteMany
   */
  export type TouristSpotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TouristSpots to delete
     */
    where?: TouristSpotWhereInput
    /**
     * Limit how many TouristSpots to delete.
     */
    limit?: number
  }

  /**
   * TouristSpot.products
   */
  export type TouristSpot$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    where?: ProductTouristSpotWhereInput
    orderBy?: ProductTouristSpotOrderByWithRelationInput | ProductTouristSpotOrderByWithRelationInput[]
    cursor?: ProductTouristSpotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductTouristSpotScalarFieldEnum | ProductTouristSpotScalarFieldEnum[]
  }

  /**
   * TouristSpot without action
   */
  export type TouristSpotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TouristSpot
     */
    select?: TouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TouristSpot
     */
    omit?: TouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TouristSpotInclude<ExtArgs> | null
  }


  /**
   * Model ProductState
   */

  export type AggregateProductState = {
    _count: ProductStateCountAggregateOutputType | null
    _avg: ProductStateAvgAggregateOutputType | null
    _sum: ProductStateSumAggregateOutputType | null
    _min: ProductStateMinAggregateOutputType | null
    _max: ProductStateMaxAggregateOutputType | null
  }

  export type ProductStateAvgAggregateOutputType = {
    order: number | null
  }

  export type ProductStateSumAggregateOutputType = {
    order: number | null
  }

  export type ProductStateMinAggregateOutputType = {
    productId: string | null
    stateId: string | null
    order: number | null
    isPrimary: boolean | null
  }

  export type ProductStateMaxAggregateOutputType = {
    productId: string | null
    stateId: string | null
    order: number | null
    isPrimary: boolean | null
  }

  export type ProductStateCountAggregateOutputType = {
    productId: number
    stateId: number
    order: number
    isPrimary: number
    _all: number
  }


  export type ProductStateAvgAggregateInputType = {
    order?: true
  }

  export type ProductStateSumAggregateInputType = {
    order?: true
  }

  export type ProductStateMinAggregateInputType = {
    productId?: true
    stateId?: true
    order?: true
    isPrimary?: true
  }

  export type ProductStateMaxAggregateInputType = {
    productId?: true
    stateId?: true
    order?: true
    isPrimary?: true
  }

  export type ProductStateCountAggregateInputType = {
    productId?: true
    stateId?: true
    order?: true
    isPrimary?: true
    _all?: true
  }

  export type ProductStateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductState to aggregate.
     */
    where?: ProductStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductStates to fetch.
     */
    orderBy?: ProductStateOrderByWithRelationInput | ProductStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductStates
    **/
    _count?: true | ProductStateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductStateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductStateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductStateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductStateMaxAggregateInputType
  }

  export type GetProductStateAggregateType<T extends ProductStateAggregateArgs> = {
        [P in keyof T & keyof AggregateProductState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductState[P]>
      : GetScalarType<T[P], AggregateProductState[P]>
  }




  export type ProductStateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductStateWhereInput
    orderBy?: ProductStateOrderByWithAggregationInput | ProductStateOrderByWithAggregationInput[]
    by: ProductStateScalarFieldEnum[] | ProductStateScalarFieldEnum
    having?: ProductStateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductStateCountAggregateInputType | true
    _avg?: ProductStateAvgAggregateInputType
    _sum?: ProductStateSumAggregateInputType
    _min?: ProductStateMinAggregateInputType
    _max?: ProductStateMaxAggregateInputType
  }

  export type ProductStateGroupByOutputType = {
    productId: string
    stateId: string
    order: number
    isPrimary: boolean
    _count: ProductStateCountAggregateOutputType | null
    _avg: ProductStateAvgAggregateOutputType | null
    _sum: ProductStateSumAggregateOutputType | null
    _min: ProductStateMinAggregateOutputType | null
    _max: ProductStateMaxAggregateOutputType | null
  }

  type GetProductStateGroupByPayload<T extends ProductStateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductStateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductStateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductStateGroupByOutputType[P]>
            : GetScalarType<T[P], ProductStateGroupByOutputType[P]>
        }
      >
    >


  export type ProductStateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    stateId?: boolean
    order?: boolean
    isPrimary?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    state?: boolean | StateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productState"]>

  export type ProductStateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    stateId?: boolean
    order?: boolean
    isPrimary?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    state?: boolean | StateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productState"]>

  export type ProductStateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    stateId?: boolean
    order?: boolean
    isPrimary?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    state?: boolean | StateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productState"]>

  export type ProductStateSelectScalar = {
    productId?: boolean
    stateId?: boolean
    order?: boolean
    isPrimary?: boolean
  }

  export type ProductStateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"productId" | "stateId" | "order" | "isPrimary", ExtArgs["result"]["productState"]>
  export type ProductStateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    state?: boolean | StateDefaultArgs<ExtArgs>
  }
  export type ProductStateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    state?: boolean | StateDefaultArgs<ExtArgs>
  }
  export type ProductStateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    state?: boolean | StateDefaultArgs<ExtArgs>
  }

  export type $ProductStatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductState"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      state: Prisma.$StatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      productId: string
      stateId: string
      order: number
      isPrimary: boolean
    }, ExtArgs["result"]["productState"]>
    composites: {}
  }

  type ProductStateGetPayload<S extends boolean | null | undefined | ProductStateDefaultArgs> = $Result.GetResult<Prisma.$ProductStatePayload, S>

  type ProductStateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductStateCountAggregateInputType | true
    }

  export interface ProductStateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductState'], meta: { name: 'ProductState' } }
    /**
     * Find zero or one ProductState that matches the filter.
     * @param {ProductStateFindUniqueArgs} args - Arguments to find a ProductState
     * @example
     * // Get one ProductState
     * const productState = await prisma.productState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductStateFindUniqueArgs>(args: SelectSubset<T, ProductStateFindUniqueArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductStateFindUniqueOrThrowArgs} args - Arguments to find a ProductState
     * @example
     * // Get one ProductState
     * const productState = await prisma.productState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductStateFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateFindFirstArgs} args - Arguments to find a ProductState
     * @example
     * // Get one ProductState
     * const productState = await prisma.productState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductStateFindFirstArgs>(args?: SelectSubset<T, ProductStateFindFirstArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateFindFirstOrThrowArgs} args - Arguments to find a ProductState
     * @example
     * // Get one ProductState
     * const productState = await prisma.productState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductStateFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductStateFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductStates
     * const productStates = await prisma.productState.findMany()
     * 
     * // Get first 10 ProductStates
     * const productStates = await prisma.productState.findMany({ take: 10 })
     * 
     * // Only select the `productId`
     * const productStateWithProductIdOnly = await prisma.productState.findMany({ select: { productId: true } })
     * 
     */
    findMany<T extends ProductStateFindManyArgs>(args?: SelectSubset<T, ProductStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductState.
     * @param {ProductStateCreateArgs} args - Arguments to create a ProductState.
     * @example
     * // Create one ProductState
     * const ProductState = await prisma.productState.create({
     *   data: {
     *     // ... data to create a ProductState
     *   }
     * })
     * 
     */
    create<T extends ProductStateCreateArgs>(args: SelectSubset<T, ProductStateCreateArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductStates.
     * @param {ProductStateCreateManyArgs} args - Arguments to create many ProductStates.
     * @example
     * // Create many ProductStates
     * const productState = await prisma.productState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductStateCreateManyArgs>(args?: SelectSubset<T, ProductStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductStates and returns the data saved in the database.
     * @param {ProductStateCreateManyAndReturnArgs} args - Arguments to create many ProductStates.
     * @example
     * // Create many ProductStates
     * const productState = await prisma.productState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductStates and only return the `productId`
     * const productStateWithProductIdOnly = await prisma.productState.createManyAndReturn({
     *   select: { productId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductStateCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductState.
     * @param {ProductStateDeleteArgs} args - Arguments to delete one ProductState.
     * @example
     * // Delete one ProductState
     * const ProductState = await prisma.productState.delete({
     *   where: {
     *     // ... filter to delete one ProductState
     *   }
     * })
     * 
     */
    delete<T extends ProductStateDeleteArgs>(args: SelectSubset<T, ProductStateDeleteArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductState.
     * @param {ProductStateUpdateArgs} args - Arguments to update one ProductState.
     * @example
     * // Update one ProductState
     * const productState = await prisma.productState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductStateUpdateArgs>(args: SelectSubset<T, ProductStateUpdateArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductStates.
     * @param {ProductStateDeleteManyArgs} args - Arguments to filter ProductStates to delete.
     * @example
     * // Delete a few ProductStates
     * const { count } = await prisma.productState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductStateDeleteManyArgs>(args?: SelectSubset<T, ProductStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductStates
     * const productState = await prisma.productState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductStateUpdateManyArgs>(args: SelectSubset<T, ProductStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductStates and returns the data updated in the database.
     * @param {ProductStateUpdateManyAndReturnArgs} args - Arguments to update many ProductStates.
     * @example
     * // Update many ProductStates
     * const productState = await prisma.productState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductStates and only return the `productId`
     * const productStateWithProductIdOnly = await prisma.productState.updateManyAndReturn({
     *   select: { productId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductStateUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductState.
     * @param {ProductStateUpsertArgs} args - Arguments to update or create a ProductState.
     * @example
     * // Update or create a ProductState
     * const productState = await prisma.productState.upsert({
     *   create: {
     *     // ... data to create a ProductState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductState we want to update
     *   }
     * })
     */
    upsert<T extends ProductStateUpsertArgs>(args: SelectSubset<T, ProductStateUpsertArgs<ExtArgs>>): Prisma__ProductStateClient<$Result.GetResult<Prisma.$ProductStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateCountArgs} args - Arguments to filter ProductStates to count.
     * @example
     * // Count the number of ProductStates
     * const count = await prisma.productState.count({
     *   where: {
     *     // ... the filter for the ProductStates we want to count
     *   }
     * })
    **/
    count<T extends ProductStateCountArgs>(
      args?: Subset<T, ProductStateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductStateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductStateAggregateArgs>(args: Subset<T, ProductStateAggregateArgs>): Prisma.PrismaPromise<GetProductStateAggregateType<T>>

    /**
     * Group by ProductState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductStateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductStateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductStateGroupByArgs['orderBy'] }
        : { orderBy?: ProductStateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductState model
   */
  readonly fields: ProductStateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductState.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductStateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    state<T extends StateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StateDefaultArgs<ExtArgs>>): Prisma__StateClient<$Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductState model
   */
  interface ProductStateFieldRefs {
    readonly productId: FieldRef<"ProductState", 'String'>
    readonly stateId: FieldRef<"ProductState", 'String'>
    readonly order: FieldRef<"ProductState", 'Int'>
    readonly isPrimary: FieldRef<"ProductState", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * ProductState findUnique
   */
  export type ProductStateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * Filter, which ProductState to fetch.
     */
    where: ProductStateWhereUniqueInput
  }

  /**
   * ProductState findUniqueOrThrow
   */
  export type ProductStateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * Filter, which ProductState to fetch.
     */
    where: ProductStateWhereUniqueInput
  }

  /**
   * ProductState findFirst
   */
  export type ProductStateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * Filter, which ProductState to fetch.
     */
    where?: ProductStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductStates to fetch.
     */
    orderBy?: ProductStateOrderByWithRelationInput | ProductStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductStates.
     */
    cursor?: ProductStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductStates.
     */
    distinct?: ProductStateScalarFieldEnum | ProductStateScalarFieldEnum[]
  }

  /**
   * ProductState findFirstOrThrow
   */
  export type ProductStateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * Filter, which ProductState to fetch.
     */
    where?: ProductStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductStates to fetch.
     */
    orderBy?: ProductStateOrderByWithRelationInput | ProductStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductStates.
     */
    cursor?: ProductStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductStates.
     */
    distinct?: ProductStateScalarFieldEnum | ProductStateScalarFieldEnum[]
  }

  /**
   * ProductState findMany
   */
  export type ProductStateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * Filter, which ProductStates to fetch.
     */
    where?: ProductStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductStates to fetch.
     */
    orderBy?: ProductStateOrderByWithRelationInput | ProductStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductStates.
     */
    cursor?: ProductStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductStates.
     */
    distinct?: ProductStateScalarFieldEnum | ProductStateScalarFieldEnum[]
  }

  /**
   * ProductState create
   */
  export type ProductStateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductState.
     */
    data: XOR<ProductStateCreateInput, ProductStateUncheckedCreateInput>
  }

  /**
   * ProductState createMany
   */
  export type ProductStateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductStates.
     */
    data: ProductStateCreateManyInput | ProductStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductState createManyAndReturn
   */
  export type ProductStateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * The data used to create many ProductStates.
     */
    data: ProductStateCreateManyInput | ProductStateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductState update
   */
  export type ProductStateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductState.
     */
    data: XOR<ProductStateUpdateInput, ProductStateUncheckedUpdateInput>
    /**
     * Choose, which ProductState to update.
     */
    where: ProductStateWhereUniqueInput
  }

  /**
   * ProductState updateMany
   */
  export type ProductStateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductStates.
     */
    data: XOR<ProductStateUpdateManyMutationInput, ProductStateUncheckedUpdateManyInput>
    /**
     * Filter which ProductStates to update
     */
    where?: ProductStateWhereInput
    /**
     * Limit how many ProductStates to update.
     */
    limit?: number
  }

  /**
   * ProductState updateManyAndReturn
   */
  export type ProductStateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * The data used to update ProductStates.
     */
    data: XOR<ProductStateUpdateManyMutationInput, ProductStateUncheckedUpdateManyInput>
    /**
     * Filter which ProductStates to update
     */
    where?: ProductStateWhereInput
    /**
     * Limit how many ProductStates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductState upsert
   */
  export type ProductStateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductState to update in case it exists.
     */
    where: ProductStateWhereUniqueInput
    /**
     * In case the ProductState found by the `where` argument doesn't exist, create a new ProductState with this data.
     */
    create: XOR<ProductStateCreateInput, ProductStateUncheckedCreateInput>
    /**
     * In case the ProductState was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductStateUpdateInput, ProductStateUncheckedUpdateInput>
  }

  /**
   * ProductState delete
   */
  export type ProductStateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
    /**
     * Filter which ProductState to delete.
     */
    where: ProductStateWhereUniqueInput
  }

  /**
   * ProductState deleteMany
   */
  export type ProductStateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductStates to delete
     */
    where?: ProductStateWhereInput
    /**
     * Limit how many ProductStates to delete.
     */
    limit?: number
  }

  /**
   * ProductState without action
   */
  export type ProductStateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductState
     */
    select?: ProductStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductState
     */
    omit?: ProductStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductStateInclude<ExtArgs> | null
  }


  /**
   * Model ProductCity
   */

  export type AggregateProductCity = {
    _count: ProductCityCountAggregateOutputType | null
    _avg: ProductCityAvgAggregateOutputType | null
    _sum: ProductCitySumAggregateOutputType | null
    _min: ProductCityMinAggregateOutputType | null
    _max: ProductCityMaxAggregateOutputType | null
  }

  export type ProductCityAvgAggregateOutputType = {
    order: number | null
  }

  export type ProductCitySumAggregateOutputType = {
    order: number | null
  }

  export type ProductCityMinAggregateOutputType = {
    productId: string | null
    cityId: string | null
    order: number | null
    isPrimary: boolean | null
  }

  export type ProductCityMaxAggregateOutputType = {
    productId: string | null
    cityId: string | null
    order: number | null
    isPrimary: boolean | null
  }

  export type ProductCityCountAggregateOutputType = {
    productId: number
    cityId: number
    order: number
    isPrimary: number
    _all: number
  }


  export type ProductCityAvgAggregateInputType = {
    order?: true
  }

  export type ProductCitySumAggregateInputType = {
    order?: true
  }

  export type ProductCityMinAggregateInputType = {
    productId?: true
    cityId?: true
    order?: true
    isPrimary?: true
  }

  export type ProductCityMaxAggregateInputType = {
    productId?: true
    cityId?: true
    order?: true
    isPrimary?: true
  }

  export type ProductCityCountAggregateInputType = {
    productId?: true
    cityId?: true
    order?: true
    isPrimary?: true
    _all?: true
  }

  export type ProductCityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductCity to aggregate.
     */
    where?: ProductCityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductCities to fetch.
     */
    orderBy?: ProductCityOrderByWithRelationInput | ProductCityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductCityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductCities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductCities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductCities
    **/
    _count?: true | ProductCityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductCityAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductCitySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductCityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductCityMaxAggregateInputType
  }

  export type GetProductCityAggregateType<T extends ProductCityAggregateArgs> = {
        [P in keyof T & keyof AggregateProductCity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductCity[P]>
      : GetScalarType<T[P], AggregateProductCity[P]>
  }




  export type ProductCityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductCityWhereInput
    orderBy?: ProductCityOrderByWithAggregationInput | ProductCityOrderByWithAggregationInput[]
    by: ProductCityScalarFieldEnum[] | ProductCityScalarFieldEnum
    having?: ProductCityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCityCountAggregateInputType | true
    _avg?: ProductCityAvgAggregateInputType
    _sum?: ProductCitySumAggregateInputType
    _min?: ProductCityMinAggregateInputType
    _max?: ProductCityMaxAggregateInputType
  }

  export type ProductCityGroupByOutputType = {
    productId: string
    cityId: string
    order: number
    isPrimary: boolean
    _count: ProductCityCountAggregateOutputType | null
    _avg: ProductCityAvgAggregateOutputType | null
    _sum: ProductCitySumAggregateOutputType | null
    _min: ProductCityMinAggregateOutputType | null
    _max: ProductCityMaxAggregateOutputType | null
  }

  type GetProductCityGroupByPayload<T extends ProductCityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductCityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductCityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductCityGroupByOutputType[P]>
            : GetScalarType<T[P], ProductCityGroupByOutputType[P]>
        }
      >
    >


  export type ProductCitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    cityId?: boolean
    order?: boolean
    isPrimary?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productCity"]>

  export type ProductCitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    cityId?: boolean
    order?: boolean
    isPrimary?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productCity"]>

  export type ProductCitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    cityId?: boolean
    order?: boolean
    isPrimary?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productCity"]>

  export type ProductCitySelectScalar = {
    productId?: boolean
    cityId?: boolean
    order?: boolean
    isPrimary?: boolean
  }

  export type ProductCityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"productId" | "cityId" | "order" | "isPrimary", ExtArgs["result"]["productCity"]>
  export type ProductCityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
  }
  export type ProductCityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
  }
  export type ProductCityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
  }

  export type $ProductCityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductCity"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      city: Prisma.$CityPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      productId: string
      cityId: string
      order: number
      isPrimary: boolean
    }, ExtArgs["result"]["productCity"]>
    composites: {}
  }

  type ProductCityGetPayload<S extends boolean | null | undefined | ProductCityDefaultArgs> = $Result.GetResult<Prisma.$ProductCityPayload, S>

  type ProductCityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductCityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCityCountAggregateInputType | true
    }

  export interface ProductCityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductCity'], meta: { name: 'ProductCity' } }
    /**
     * Find zero or one ProductCity that matches the filter.
     * @param {ProductCityFindUniqueArgs} args - Arguments to find a ProductCity
     * @example
     * // Get one ProductCity
     * const productCity = await prisma.productCity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductCityFindUniqueArgs>(args: SelectSubset<T, ProductCityFindUniqueArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductCity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductCityFindUniqueOrThrowArgs} args - Arguments to find a ProductCity
     * @example
     * // Get one ProductCity
     * const productCity = await prisma.productCity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductCityFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductCityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductCity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityFindFirstArgs} args - Arguments to find a ProductCity
     * @example
     * // Get one ProductCity
     * const productCity = await prisma.productCity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductCityFindFirstArgs>(args?: SelectSubset<T, ProductCityFindFirstArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductCity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityFindFirstOrThrowArgs} args - Arguments to find a ProductCity
     * @example
     * // Get one ProductCity
     * const productCity = await prisma.productCity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductCityFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductCityFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductCities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductCities
     * const productCities = await prisma.productCity.findMany()
     * 
     * // Get first 10 ProductCities
     * const productCities = await prisma.productCity.findMany({ take: 10 })
     * 
     * // Only select the `productId`
     * const productCityWithProductIdOnly = await prisma.productCity.findMany({ select: { productId: true } })
     * 
     */
    findMany<T extends ProductCityFindManyArgs>(args?: SelectSubset<T, ProductCityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductCity.
     * @param {ProductCityCreateArgs} args - Arguments to create a ProductCity.
     * @example
     * // Create one ProductCity
     * const ProductCity = await prisma.productCity.create({
     *   data: {
     *     // ... data to create a ProductCity
     *   }
     * })
     * 
     */
    create<T extends ProductCityCreateArgs>(args: SelectSubset<T, ProductCityCreateArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductCities.
     * @param {ProductCityCreateManyArgs} args - Arguments to create many ProductCities.
     * @example
     * // Create many ProductCities
     * const productCity = await prisma.productCity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCityCreateManyArgs>(args?: SelectSubset<T, ProductCityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductCities and returns the data saved in the database.
     * @param {ProductCityCreateManyAndReturnArgs} args - Arguments to create many ProductCities.
     * @example
     * // Create many ProductCities
     * const productCity = await prisma.productCity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductCities and only return the `productId`
     * const productCityWithProductIdOnly = await prisma.productCity.createManyAndReturn({
     *   select: { productId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCityCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductCity.
     * @param {ProductCityDeleteArgs} args - Arguments to delete one ProductCity.
     * @example
     * // Delete one ProductCity
     * const ProductCity = await prisma.productCity.delete({
     *   where: {
     *     // ... filter to delete one ProductCity
     *   }
     * })
     * 
     */
    delete<T extends ProductCityDeleteArgs>(args: SelectSubset<T, ProductCityDeleteArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductCity.
     * @param {ProductCityUpdateArgs} args - Arguments to update one ProductCity.
     * @example
     * // Update one ProductCity
     * const productCity = await prisma.productCity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductCityUpdateArgs>(args: SelectSubset<T, ProductCityUpdateArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductCities.
     * @param {ProductCityDeleteManyArgs} args - Arguments to filter ProductCities to delete.
     * @example
     * // Delete a few ProductCities
     * const { count } = await prisma.productCity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductCityDeleteManyArgs>(args?: SelectSubset<T, ProductCityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductCities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductCities
     * const productCity = await prisma.productCity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductCityUpdateManyArgs>(args: SelectSubset<T, ProductCityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductCities and returns the data updated in the database.
     * @param {ProductCityUpdateManyAndReturnArgs} args - Arguments to update many ProductCities.
     * @example
     * // Update many ProductCities
     * const productCity = await prisma.productCity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductCities and only return the `productId`
     * const productCityWithProductIdOnly = await prisma.productCity.updateManyAndReturn({
     *   select: { productId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductCityUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductCityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductCity.
     * @param {ProductCityUpsertArgs} args - Arguments to update or create a ProductCity.
     * @example
     * // Update or create a ProductCity
     * const productCity = await prisma.productCity.upsert({
     *   create: {
     *     // ... data to create a ProductCity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductCity we want to update
     *   }
     * })
     */
    upsert<T extends ProductCityUpsertArgs>(args: SelectSubset<T, ProductCityUpsertArgs<ExtArgs>>): Prisma__ProductCityClient<$Result.GetResult<Prisma.$ProductCityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductCities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityCountArgs} args - Arguments to filter ProductCities to count.
     * @example
     * // Count the number of ProductCities
     * const count = await prisma.productCity.count({
     *   where: {
     *     // ... the filter for the ProductCities we want to count
     *   }
     * })
    **/
    count<T extends ProductCityCountArgs>(
      args?: Subset<T, ProductCityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductCity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductCityAggregateArgs>(args: Subset<T, ProductCityAggregateArgs>): Prisma.PrismaPromise<GetProductCityAggregateType<T>>

    /**
     * Group by ProductCity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductCityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductCityGroupByArgs['orderBy'] }
        : { orderBy?: ProductCityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductCityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductCityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductCity model
   */
  readonly fields: ProductCityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductCity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductCityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    city<T extends CityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CityDefaultArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductCity model
   */
  interface ProductCityFieldRefs {
    readonly productId: FieldRef<"ProductCity", 'String'>
    readonly cityId: FieldRef<"ProductCity", 'String'>
    readonly order: FieldRef<"ProductCity", 'Int'>
    readonly isPrimary: FieldRef<"ProductCity", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * ProductCity findUnique
   */
  export type ProductCityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * Filter, which ProductCity to fetch.
     */
    where: ProductCityWhereUniqueInput
  }

  /**
   * ProductCity findUniqueOrThrow
   */
  export type ProductCityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * Filter, which ProductCity to fetch.
     */
    where: ProductCityWhereUniqueInput
  }

  /**
   * ProductCity findFirst
   */
  export type ProductCityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * Filter, which ProductCity to fetch.
     */
    where?: ProductCityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductCities to fetch.
     */
    orderBy?: ProductCityOrderByWithRelationInput | ProductCityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductCities.
     */
    cursor?: ProductCityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductCities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductCities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductCities.
     */
    distinct?: ProductCityScalarFieldEnum | ProductCityScalarFieldEnum[]
  }

  /**
   * ProductCity findFirstOrThrow
   */
  export type ProductCityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * Filter, which ProductCity to fetch.
     */
    where?: ProductCityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductCities to fetch.
     */
    orderBy?: ProductCityOrderByWithRelationInput | ProductCityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductCities.
     */
    cursor?: ProductCityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductCities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductCities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductCities.
     */
    distinct?: ProductCityScalarFieldEnum | ProductCityScalarFieldEnum[]
  }

  /**
   * ProductCity findMany
   */
  export type ProductCityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * Filter, which ProductCities to fetch.
     */
    where?: ProductCityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductCities to fetch.
     */
    orderBy?: ProductCityOrderByWithRelationInput | ProductCityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductCities.
     */
    cursor?: ProductCityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductCities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductCities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductCities.
     */
    distinct?: ProductCityScalarFieldEnum | ProductCityScalarFieldEnum[]
  }

  /**
   * ProductCity create
   */
  export type ProductCityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductCity.
     */
    data: XOR<ProductCityCreateInput, ProductCityUncheckedCreateInput>
  }

  /**
   * ProductCity createMany
   */
  export type ProductCityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductCities.
     */
    data: ProductCityCreateManyInput | ProductCityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductCity createManyAndReturn
   */
  export type ProductCityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * The data used to create many ProductCities.
     */
    data: ProductCityCreateManyInput | ProductCityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductCity update
   */
  export type ProductCityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductCity.
     */
    data: XOR<ProductCityUpdateInput, ProductCityUncheckedUpdateInput>
    /**
     * Choose, which ProductCity to update.
     */
    where: ProductCityWhereUniqueInput
  }

  /**
   * ProductCity updateMany
   */
  export type ProductCityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductCities.
     */
    data: XOR<ProductCityUpdateManyMutationInput, ProductCityUncheckedUpdateManyInput>
    /**
     * Filter which ProductCities to update
     */
    where?: ProductCityWhereInput
    /**
     * Limit how many ProductCities to update.
     */
    limit?: number
  }

  /**
   * ProductCity updateManyAndReturn
   */
  export type ProductCityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * The data used to update ProductCities.
     */
    data: XOR<ProductCityUpdateManyMutationInput, ProductCityUncheckedUpdateManyInput>
    /**
     * Filter which ProductCities to update
     */
    where?: ProductCityWhereInput
    /**
     * Limit how many ProductCities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductCity upsert
   */
  export type ProductCityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductCity to update in case it exists.
     */
    where: ProductCityWhereUniqueInput
    /**
     * In case the ProductCity found by the `where` argument doesn't exist, create a new ProductCity with this data.
     */
    create: XOR<ProductCityCreateInput, ProductCityUncheckedCreateInput>
    /**
     * In case the ProductCity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductCityUpdateInput, ProductCityUncheckedUpdateInput>
  }

  /**
   * ProductCity delete
   */
  export type ProductCityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
    /**
     * Filter which ProductCity to delete.
     */
    where: ProductCityWhereUniqueInput
  }

  /**
   * ProductCity deleteMany
   */
  export type ProductCityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductCities to delete
     */
    where?: ProductCityWhereInput
    /**
     * Limit how many ProductCities to delete.
     */
    limit?: number
  }

  /**
   * ProductCity without action
   */
  export type ProductCityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCity
     */
    select?: ProductCitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductCity
     */
    omit?: ProductCityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductCityInclude<ExtArgs> | null
  }


  /**
   * Model ProductTouristSpot
   */

  export type AggregateProductTouristSpot = {
    _count: ProductTouristSpotCountAggregateOutputType | null
    _avg: ProductTouristSpotAvgAggregateOutputType | null
    _sum: ProductTouristSpotSumAggregateOutputType | null
    _min: ProductTouristSpotMinAggregateOutputType | null
    _max: ProductTouristSpotMaxAggregateOutputType | null
  }

  export type ProductTouristSpotAvgAggregateOutputType = {
    order: number | null
  }

  export type ProductTouristSpotSumAggregateOutputType = {
    order: number | null
  }

  export type ProductTouristSpotMinAggregateOutputType = {
    productId: string | null
    touristSpotId: string | null
    order: number | null
  }

  export type ProductTouristSpotMaxAggregateOutputType = {
    productId: string | null
    touristSpotId: string | null
    order: number | null
  }

  export type ProductTouristSpotCountAggregateOutputType = {
    productId: number
    touristSpotId: number
    order: number
    _all: number
  }


  export type ProductTouristSpotAvgAggregateInputType = {
    order?: true
  }

  export type ProductTouristSpotSumAggregateInputType = {
    order?: true
  }

  export type ProductTouristSpotMinAggregateInputType = {
    productId?: true
    touristSpotId?: true
    order?: true
  }

  export type ProductTouristSpotMaxAggregateInputType = {
    productId?: true
    touristSpotId?: true
    order?: true
  }

  export type ProductTouristSpotCountAggregateInputType = {
    productId?: true
    touristSpotId?: true
    order?: true
    _all?: true
  }

  export type ProductTouristSpotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductTouristSpot to aggregate.
     */
    where?: ProductTouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTouristSpots to fetch.
     */
    orderBy?: ProductTouristSpotOrderByWithRelationInput | ProductTouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductTouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductTouristSpots
    **/
    _count?: true | ProductTouristSpotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductTouristSpotAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductTouristSpotSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductTouristSpotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductTouristSpotMaxAggregateInputType
  }

  export type GetProductTouristSpotAggregateType<T extends ProductTouristSpotAggregateArgs> = {
        [P in keyof T & keyof AggregateProductTouristSpot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductTouristSpot[P]>
      : GetScalarType<T[P], AggregateProductTouristSpot[P]>
  }




  export type ProductTouristSpotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductTouristSpotWhereInput
    orderBy?: ProductTouristSpotOrderByWithAggregationInput | ProductTouristSpotOrderByWithAggregationInput[]
    by: ProductTouristSpotScalarFieldEnum[] | ProductTouristSpotScalarFieldEnum
    having?: ProductTouristSpotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductTouristSpotCountAggregateInputType | true
    _avg?: ProductTouristSpotAvgAggregateInputType
    _sum?: ProductTouristSpotSumAggregateInputType
    _min?: ProductTouristSpotMinAggregateInputType
    _max?: ProductTouristSpotMaxAggregateInputType
  }

  export type ProductTouristSpotGroupByOutputType = {
    productId: string
    touristSpotId: string
    order: number
    _count: ProductTouristSpotCountAggregateOutputType | null
    _avg: ProductTouristSpotAvgAggregateOutputType | null
    _sum: ProductTouristSpotSumAggregateOutputType | null
    _min: ProductTouristSpotMinAggregateOutputType | null
    _max: ProductTouristSpotMaxAggregateOutputType | null
  }

  type GetProductTouristSpotGroupByPayload<T extends ProductTouristSpotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductTouristSpotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductTouristSpotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductTouristSpotGroupByOutputType[P]>
            : GetScalarType<T[P], ProductTouristSpotGroupByOutputType[P]>
        }
      >
    >


  export type ProductTouristSpotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    touristSpotId?: boolean
    order?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    touristSpot?: boolean | TouristSpotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productTouristSpot"]>

  export type ProductTouristSpotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    touristSpotId?: boolean
    order?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    touristSpot?: boolean | TouristSpotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productTouristSpot"]>

  export type ProductTouristSpotSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productId?: boolean
    touristSpotId?: boolean
    order?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    touristSpot?: boolean | TouristSpotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productTouristSpot"]>

  export type ProductTouristSpotSelectScalar = {
    productId?: boolean
    touristSpotId?: boolean
    order?: boolean
  }

  export type ProductTouristSpotOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"productId" | "touristSpotId" | "order", ExtArgs["result"]["productTouristSpot"]>
  export type ProductTouristSpotInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    touristSpot?: boolean | TouristSpotDefaultArgs<ExtArgs>
  }
  export type ProductTouristSpotIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    touristSpot?: boolean | TouristSpotDefaultArgs<ExtArgs>
  }
  export type ProductTouristSpotIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    touristSpot?: boolean | TouristSpotDefaultArgs<ExtArgs>
  }

  export type $ProductTouristSpotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductTouristSpot"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      touristSpot: Prisma.$TouristSpotPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      productId: string
      touristSpotId: string
      order: number
    }, ExtArgs["result"]["productTouristSpot"]>
    composites: {}
  }

  type ProductTouristSpotGetPayload<S extends boolean | null | undefined | ProductTouristSpotDefaultArgs> = $Result.GetResult<Prisma.$ProductTouristSpotPayload, S>

  type ProductTouristSpotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductTouristSpotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductTouristSpotCountAggregateInputType | true
    }

  export interface ProductTouristSpotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductTouristSpot'], meta: { name: 'ProductTouristSpot' } }
    /**
     * Find zero or one ProductTouristSpot that matches the filter.
     * @param {ProductTouristSpotFindUniqueArgs} args - Arguments to find a ProductTouristSpot
     * @example
     * // Get one ProductTouristSpot
     * const productTouristSpot = await prisma.productTouristSpot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductTouristSpotFindUniqueArgs>(args: SelectSubset<T, ProductTouristSpotFindUniqueArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductTouristSpot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductTouristSpotFindUniqueOrThrowArgs} args - Arguments to find a ProductTouristSpot
     * @example
     * // Get one ProductTouristSpot
     * const productTouristSpot = await prisma.productTouristSpot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductTouristSpotFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductTouristSpotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductTouristSpot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotFindFirstArgs} args - Arguments to find a ProductTouristSpot
     * @example
     * // Get one ProductTouristSpot
     * const productTouristSpot = await prisma.productTouristSpot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductTouristSpotFindFirstArgs>(args?: SelectSubset<T, ProductTouristSpotFindFirstArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductTouristSpot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotFindFirstOrThrowArgs} args - Arguments to find a ProductTouristSpot
     * @example
     * // Get one ProductTouristSpot
     * const productTouristSpot = await prisma.productTouristSpot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductTouristSpotFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductTouristSpotFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductTouristSpots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductTouristSpots
     * const productTouristSpots = await prisma.productTouristSpot.findMany()
     * 
     * // Get first 10 ProductTouristSpots
     * const productTouristSpots = await prisma.productTouristSpot.findMany({ take: 10 })
     * 
     * // Only select the `productId`
     * const productTouristSpotWithProductIdOnly = await prisma.productTouristSpot.findMany({ select: { productId: true } })
     * 
     */
    findMany<T extends ProductTouristSpotFindManyArgs>(args?: SelectSubset<T, ProductTouristSpotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductTouristSpot.
     * @param {ProductTouristSpotCreateArgs} args - Arguments to create a ProductTouristSpot.
     * @example
     * // Create one ProductTouristSpot
     * const ProductTouristSpot = await prisma.productTouristSpot.create({
     *   data: {
     *     // ... data to create a ProductTouristSpot
     *   }
     * })
     * 
     */
    create<T extends ProductTouristSpotCreateArgs>(args: SelectSubset<T, ProductTouristSpotCreateArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductTouristSpots.
     * @param {ProductTouristSpotCreateManyArgs} args - Arguments to create many ProductTouristSpots.
     * @example
     * // Create many ProductTouristSpots
     * const productTouristSpot = await prisma.productTouristSpot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductTouristSpotCreateManyArgs>(args?: SelectSubset<T, ProductTouristSpotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductTouristSpots and returns the data saved in the database.
     * @param {ProductTouristSpotCreateManyAndReturnArgs} args - Arguments to create many ProductTouristSpots.
     * @example
     * // Create many ProductTouristSpots
     * const productTouristSpot = await prisma.productTouristSpot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductTouristSpots and only return the `productId`
     * const productTouristSpotWithProductIdOnly = await prisma.productTouristSpot.createManyAndReturn({
     *   select: { productId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductTouristSpotCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductTouristSpotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductTouristSpot.
     * @param {ProductTouristSpotDeleteArgs} args - Arguments to delete one ProductTouristSpot.
     * @example
     * // Delete one ProductTouristSpot
     * const ProductTouristSpot = await prisma.productTouristSpot.delete({
     *   where: {
     *     // ... filter to delete one ProductTouristSpot
     *   }
     * })
     * 
     */
    delete<T extends ProductTouristSpotDeleteArgs>(args: SelectSubset<T, ProductTouristSpotDeleteArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductTouristSpot.
     * @param {ProductTouristSpotUpdateArgs} args - Arguments to update one ProductTouristSpot.
     * @example
     * // Update one ProductTouristSpot
     * const productTouristSpot = await prisma.productTouristSpot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductTouristSpotUpdateArgs>(args: SelectSubset<T, ProductTouristSpotUpdateArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductTouristSpots.
     * @param {ProductTouristSpotDeleteManyArgs} args - Arguments to filter ProductTouristSpots to delete.
     * @example
     * // Delete a few ProductTouristSpots
     * const { count } = await prisma.productTouristSpot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductTouristSpotDeleteManyArgs>(args?: SelectSubset<T, ProductTouristSpotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductTouristSpots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductTouristSpots
     * const productTouristSpot = await prisma.productTouristSpot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductTouristSpotUpdateManyArgs>(args: SelectSubset<T, ProductTouristSpotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductTouristSpots and returns the data updated in the database.
     * @param {ProductTouristSpotUpdateManyAndReturnArgs} args - Arguments to update many ProductTouristSpots.
     * @example
     * // Update many ProductTouristSpots
     * const productTouristSpot = await prisma.productTouristSpot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductTouristSpots and only return the `productId`
     * const productTouristSpotWithProductIdOnly = await prisma.productTouristSpot.updateManyAndReturn({
     *   select: { productId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductTouristSpotUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductTouristSpotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductTouristSpot.
     * @param {ProductTouristSpotUpsertArgs} args - Arguments to update or create a ProductTouristSpot.
     * @example
     * // Update or create a ProductTouristSpot
     * const productTouristSpot = await prisma.productTouristSpot.upsert({
     *   create: {
     *     // ... data to create a ProductTouristSpot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductTouristSpot we want to update
     *   }
     * })
     */
    upsert<T extends ProductTouristSpotUpsertArgs>(args: SelectSubset<T, ProductTouristSpotUpsertArgs<ExtArgs>>): Prisma__ProductTouristSpotClient<$Result.GetResult<Prisma.$ProductTouristSpotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductTouristSpots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotCountArgs} args - Arguments to filter ProductTouristSpots to count.
     * @example
     * // Count the number of ProductTouristSpots
     * const count = await prisma.productTouristSpot.count({
     *   where: {
     *     // ... the filter for the ProductTouristSpots we want to count
     *   }
     * })
    **/
    count<T extends ProductTouristSpotCountArgs>(
      args?: Subset<T, ProductTouristSpotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductTouristSpotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductTouristSpot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductTouristSpotAggregateArgs>(args: Subset<T, ProductTouristSpotAggregateArgs>): Prisma.PrismaPromise<GetProductTouristSpotAggregateType<T>>

    /**
     * Group by ProductTouristSpot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTouristSpotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductTouristSpotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductTouristSpotGroupByArgs['orderBy'] }
        : { orderBy?: ProductTouristSpotGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductTouristSpotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductTouristSpotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductTouristSpot model
   */
  readonly fields: ProductTouristSpotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductTouristSpot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductTouristSpotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    touristSpot<T extends TouristSpotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TouristSpotDefaultArgs<ExtArgs>>): Prisma__TouristSpotClient<$Result.GetResult<Prisma.$TouristSpotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductTouristSpot model
   */
  interface ProductTouristSpotFieldRefs {
    readonly productId: FieldRef<"ProductTouristSpot", 'String'>
    readonly touristSpotId: FieldRef<"ProductTouristSpot", 'String'>
    readonly order: FieldRef<"ProductTouristSpot", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ProductTouristSpot findUnique
   */
  export type ProductTouristSpotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which ProductTouristSpot to fetch.
     */
    where: ProductTouristSpotWhereUniqueInput
  }

  /**
   * ProductTouristSpot findUniqueOrThrow
   */
  export type ProductTouristSpotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which ProductTouristSpot to fetch.
     */
    where: ProductTouristSpotWhereUniqueInput
  }

  /**
   * ProductTouristSpot findFirst
   */
  export type ProductTouristSpotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which ProductTouristSpot to fetch.
     */
    where?: ProductTouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTouristSpots to fetch.
     */
    orderBy?: ProductTouristSpotOrderByWithRelationInput | ProductTouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductTouristSpots.
     */
    cursor?: ProductTouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductTouristSpots.
     */
    distinct?: ProductTouristSpotScalarFieldEnum | ProductTouristSpotScalarFieldEnum[]
  }

  /**
   * ProductTouristSpot findFirstOrThrow
   */
  export type ProductTouristSpotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which ProductTouristSpot to fetch.
     */
    where?: ProductTouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTouristSpots to fetch.
     */
    orderBy?: ProductTouristSpotOrderByWithRelationInput | ProductTouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductTouristSpots.
     */
    cursor?: ProductTouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductTouristSpots.
     */
    distinct?: ProductTouristSpotScalarFieldEnum | ProductTouristSpotScalarFieldEnum[]
  }

  /**
   * ProductTouristSpot findMany
   */
  export type ProductTouristSpotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * Filter, which ProductTouristSpots to fetch.
     */
    where?: ProductTouristSpotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTouristSpots to fetch.
     */
    orderBy?: ProductTouristSpotOrderByWithRelationInput | ProductTouristSpotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductTouristSpots.
     */
    cursor?: ProductTouristSpotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTouristSpots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTouristSpots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductTouristSpots.
     */
    distinct?: ProductTouristSpotScalarFieldEnum | ProductTouristSpotScalarFieldEnum[]
  }

  /**
   * ProductTouristSpot create
   */
  export type ProductTouristSpotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductTouristSpot.
     */
    data: XOR<ProductTouristSpotCreateInput, ProductTouristSpotUncheckedCreateInput>
  }

  /**
   * ProductTouristSpot createMany
   */
  export type ProductTouristSpotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductTouristSpots.
     */
    data: ProductTouristSpotCreateManyInput | ProductTouristSpotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductTouristSpot createManyAndReturn
   */
  export type ProductTouristSpotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * The data used to create many ProductTouristSpots.
     */
    data: ProductTouristSpotCreateManyInput | ProductTouristSpotCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductTouristSpot update
   */
  export type ProductTouristSpotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductTouristSpot.
     */
    data: XOR<ProductTouristSpotUpdateInput, ProductTouristSpotUncheckedUpdateInput>
    /**
     * Choose, which ProductTouristSpot to update.
     */
    where: ProductTouristSpotWhereUniqueInput
  }

  /**
   * ProductTouristSpot updateMany
   */
  export type ProductTouristSpotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductTouristSpots.
     */
    data: XOR<ProductTouristSpotUpdateManyMutationInput, ProductTouristSpotUncheckedUpdateManyInput>
    /**
     * Filter which ProductTouristSpots to update
     */
    where?: ProductTouristSpotWhereInput
    /**
     * Limit how many ProductTouristSpots to update.
     */
    limit?: number
  }

  /**
   * ProductTouristSpot updateManyAndReturn
   */
  export type ProductTouristSpotUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * The data used to update ProductTouristSpots.
     */
    data: XOR<ProductTouristSpotUpdateManyMutationInput, ProductTouristSpotUncheckedUpdateManyInput>
    /**
     * Filter which ProductTouristSpots to update
     */
    where?: ProductTouristSpotWhereInput
    /**
     * Limit how many ProductTouristSpots to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductTouristSpot upsert
   */
  export type ProductTouristSpotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductTouristSpot to update in case it exists.
     */
    where: ProductTouristSpotWhereUniqueInput
    /**
     * In case the ProductTouristSpot found by the `where` argument doesn't exist, create a new ProductTouristSpot with this data.
     */
    create: XOR<ProductTouristSpotCreateInput, ProductTouristSpotUncheckedCreateInput>
    /**
     * In case the ProductTouristSpot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductTouristSpotUpdateInput, ProductTouristSpotUncheckedUpdateInput>
  }

  /**
   * ProductTouristSpot delete
   */
  export type ProductTouristSpotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
    /**
     * Filter which ProductTouristSpot to delete.
     */
    where: ProductTouristSpotWhereUniqueInput
  }

  /**
   * ProductTouristSpot deleteMany
   */
  export type ProductTouristSpotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductTouristSpots to delete
     */
    where?: ProductTouristSpotWhereInput
    /**
     * Limit how many ProductTouristSpots to delete.
     */
    limit?: number
  }

  /**
   * ProductTouristSpot without action
   */
  export type ProductTouristSpotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTouristSpot
     */
    select?: ProductTouristSpotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTouristSpot
     */
    omit?: ProductTouristSpotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTouristSpotInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    firstName: 'firstName',
    lastName: 'lastName',
    password: 'password',
    googleId: 'googleId',
    avatar: 'avatar',
    is_verified: 'is_verified',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const EmailVerificationScalarFieldEnum: {
    id: 'id',
    email: 'email',
    otp_hash: 'otp_hash',
    attempts: 'attempts',
    max_attempts: 'max_attempts',
    expires_at: 'expires_at',
    created_at: 'created_at'
  };

  export type EmailVerificationScalarFieldEnum = (typeof EmailVerificationScalarFieldEnum)[keyof typeof EmailVerificationScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    title: 'title',
    subtitle: 'subtitle',
    description: 'description',
    heroImage: 'heroImage',
    durationDays: 'durationDays',
    packagePrice: 'packagePrice',
    offerPrice: 'offerPrice',
    isQuickGetaway: 'isQuickGetaway',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const WishlistItemScalarFieldEnum: {
    userId: 'userId',
    productId: 'productId',
    createdAt: 'createdAt'
  };

  export type WishlistItemScalarFieldEnum = (typeof WishlistItemScalarFieldEnum)[keyof typeof WishlistItemScalarFieldEnum]


  export const ProductPhotoScalarFieldEnum: {
    id: 'id',
    photo1: 'photo1',
    photo2: 'photo2',
    photo3: 'photo3',
    photo4: 'photo4',
    productId: 'productId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductPhotoScalarFieldEnum = (typeof ProductPhotoScalarFieldEnum)[keyof typeof ProductPhotoScalarFieldEnum]


  export const ItineraryDayScalarFieldEnum: {
    id: 'id',
    dayNumber: 'dayNumber',
    image: 'image',
    description: 'description',
    productId: 'productId'
  };

  export type ItineraryDayScalarFieldEnum = (typeof ItineraryDayScalarFieldEnum)[keyof typeof ItineraryDayScalarFieldEnum]


  export const DepartureDateScalarFieldEnum: {
    id: 'id',
    startDate: 'startDate',
    endDate: 'endDate',
    totalSeats: 'totalSeats',
    availableSeats: 'availableSeats',
    productId: 'productId'
  };

  export type DepartureDateScalarFieldEnum = (typeof DepartureDateScalarFieldEnum)[keyof typeof DepartureDateScalarFieldEnum]


  export const InclusionScalarFieldEnum: {
    id: 'id',
    category: 'category',
    title: 'title',
    description: 'description',
    productId: 'productId'
  };

  export type InclusionScalarFieldEnum = (typeof InclusionScalarFieldEnum)[keyof typeof InclusionScalarFieldEnum]


  export const StateScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    image: 'image',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type StateScalarFieldEnum = (typeof StateScalarFieldEnum)[keyof typeof StateScalarFieldEnum]


  export const CityScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    stateId: 'stateId',
    image: 'image',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CityScalarFieldEnum = (typeof CityScalarFieldEnum)[keyof typeof CityScalarFieldEnum]


  export const TouristSpotScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    cityId: 'cityId',
    image: 'image',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TouristSpotScalarFieldEnum = (typeof TouristSpotScalarFieldEnum)[keyof typeof TouristSpotScalarFieldEnum]


  export const ProductStateScalarFieldEnum: {
    productId: 'productId',
    stateId: 'stateId',
    order: 'order',
    isPrimary: 'isPrimary'
  };

  export type ProductStateScalarFieldEnum = (typeof ProductStateScalarFieldEnum)[keyof typeof ProductStateScalarFieldEnum]


  export const ProductCityScalarFieldEnum: {
    productId: 'productId',
    cityId: 'cityId',
    order: 'order',
    isPrimary: 'isPrimary'
  };

  export type ProductCityScalarFieldEnum = (typeof ProductCityScalarFieldEnum)[keyof typeof ProductCityScalarFieldEnum]


  export const ProductTouristSpotScalarFieldEnum: {
    productId: 'productId',
    touristSpotId: 'touristSpotId',
    order: 'order'
  };

  export type ProductTouristSpotScalarFieldEnum = (typeof ProductTouristSpotScalarFieldEnum)[keyof typeof ProductTouristSpotScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'InclusionType'
   */
  export type EnumInclusionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InclusionType'>
    


  /**
   * Reference to a field of type 'InclusionType[]'
   */
  export type ListEnumInclusionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InclusionType[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    firstName?: StringNullableFilter<"User"> | string | null
    lastName?: StringNullableFilter<"User"> | string | null
    password?: StringNullableFilter<"User"> | string | null
    googleId?: StringNullableFilter<"User"> | string | null
    avatar?: StringNullableFilter<"User"> | string | null
    is_verified?: BoolFilter<"User"> | boolean
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    wishlist?: WishlistItemListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    googleId?: SortOrderInput | SortOrder
    avatar?: SortOrderInput | SortOrder
    is_verified?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    wishlist?: WishlistItemOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    googleId?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    firstName?: StringNullableFilter<"User"> | string | null
    lastName?: StringNullableFilter<"User"> | string | null
    password?: StringNullableFilter<"User"> | string | null
    avatar?: StringNullableFilter<"User"> | string | null
    is_verified?: BoolFilter<"User"> | boolean
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    wishlist?: WishlistItemListRelationFilter
  }, "id" | "email" | "googleId">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    googleId?: SortOrderInput | SortOrder
    avatar?: SortOrderInput | SortOrder
    is_verified?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    firstName?: StringNullableWithAggregatesFilter<"User"> | string | null
    lastName?: StringNullableWithAggregatesFilter<"User"> | string | null
    password?: StringNullableWithAggregatesFilter<"User"> | string | null
    googleId?: StringNullableWithAggregatesFilter<"User"> | string | null
    avatar?: StringNullableWithAggregatesFilter<"User"> | string | null
    is_verified?: BoolWithAggregatesFilter<"User"> | boolean
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type EmailVerificationWhereInput = {
    AND?: EmailVerificationWhereInput | EmailVerificationWhereInput[]
    OR?: EmailVerificationWhereInput[]
    NOT?: EmailVerificationWhereInput | EmailVerificationWhereInput[]
    id?: StringFilter<"EmailVerification"> | string
    email?: StringFilter<"EmailVerification"> | string
    otp_hash?: StringFilter<"EmailVerification"> | string
    attempts?: IntFilter<"EmailVerification"> | number
    max_attempts?: IntFilter<"EmailVerification"> | number
    expires_at?: DateTimeFilter<"EmailVerification"> | Date | string
    created_at?: DateTimeFilter<"EmailVerification"> | Date | string
  }

  export type EmailVerificationOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    otp_hash?: SortOrder
    attempts?: SortOrder
    max_attempts?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
  }

  export type EmailVerificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EmailVerificationWhereInput | EmailVerificationWhereInput[]
    OR?: EmailVerificationWhereInput[]
    NOT?: EmailVerificationWhereInput | EmailVerificationWhereInput[]
    email?: StringFilter<"EmailVerification"> | string
    otp_hash?: StringFilter<"EmailVerification"> | string
    attempts?: IntFilter<"EmailVerification"> | number
    max_attempts?: IntFilter<"EmailVerification"> | number
    expires_at?: DateTimeFilter<"EmailVerification"> | Date | string
    created_at?: DateTimeFilter<"EmailVerification"> | Date | string
  }, "id">

  export type EmailVerificationOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    otp_hash?: SortOrder
    attempts?: SortOrder
    max_attempts?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
    _count?: EmailVerificationCountOrderByAggregateInput
    _avg?: EmailVerificationAvgOrderByAggregateInput
    _max?: EmailVerificationMaxOrderByAggregateInput
    _min?: EmailVerificationMinOrderByAggregateInput
    _sum?: EmailVerificationSumOrderByAggregateInput
  }

  export type EmailVerificationScalarWhereWithAggregatesInput = {
    AND?: EmailVerificationScalarWhereWithAggregatesInput | EmailVerificationScalarWhereWithAggregatesInput[]
    OR?: EmailVerificationScalarWhereWithAggregatesInput[]
    NOT?: EmailVerificationScalarWhereWithAggregatesInput | EmailVerificationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EmailVerification"> | string
    email?: StringWithAggregatesFilter<"EmailVerification"> | string
    otp_hash?: StringWithAggregatesFilter<"EmailVerification"> | string
    attempts?: IntWithAggregatesFilter<"EmailVerification"> | number
    max_attempts?: IntWithAggregatesFilter<"EmailVerification"> | number
    expires_at?: DateTimeWithAggregatesFilter<"EmailVerification"> | Date | string
    created_at?: DateTimeWithAggregatesFilter<"EmailVerification"> | Date | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: StringFilter<"Product"> | string
    title?: StringFilter<"Product"> | string
    subtitle?: StringNullableFilter<"Product"> | string | null
    description?: StringFilter<"Product"> | string
    heroImage?: StringFilter<"Product"> | string
    durationDays?: IntFilter<"Product"> | number
    packagePrice?: DecimalFilter<"Product"> | Decimal | DecimalJsLike | number | string
    offerPrice?: DecimalNullableFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFilter<"Product"> | boolean
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    itineraryDays?: ItineraryDayListRelationFilter
    departures?: DepartureDateListRelationFilter
    inclusions?: InclusionListRelationFilter
    gallery?: XOR<ProductPhotoNullableScalarRelationFilter, ProductPhotoWhereInput> | null
    states?: ProductStateListRelationFilter
    cities?: ProductCityListRelationFilter
    touristSpots?: ProductTouristSpotListRelationFilter
    wishlistedBy?: WishlistItemListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrderInput | SortOrder
    description?: SortOrder
    heroImage?: SortOrder
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrderInput | SortOrder
    isQuickGetaway?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    itineraryDays?: ItineraryDayOrderByRelationAggregateInput
    departures?: DepartureDateOrderByRelationAggregateInput
    inclusions?: InclusionOrderByRelationAggregateInput
    gallery?: ProductPhotoOrderByWithRelationInput
    states?: ProductStateOrderByRelationAggregateInput
    cities?: ProductCityOrderByRelationAggregateInput
    touristSpots?: ProductTouristSpotOrderByRelationAggregateInput
    wishlistedBy?: WishlistItemOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    title?: StringFilter<"Product"> | string
    subtitle?: StringNullableFilter<"Product"> | string | null
    description?: StringFilter<"Product"> | string
    heroImage?: StringFilter<"Product"> | string
    durationDays?: IntFilter<"Product"> | number
    packagePrice?: DecimalFilter<"Product"> | Decimal | DecimalJsLike | number | string
    offerPrice?: DecimalNullableFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFilter<"Product"> | boolean
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    itineraryDays?: ItineraryDayListRelationFilter
    departures?: DepartureDateListRelationFilter
    inclusions?: InclusionListRelationFilter
    gallery?: XOR<ProductPhotoNullableScalarRelationFilter, ProductPhotoWhereInput> | null
    states?: ProductStateListRelationFilter
    cities?: ProductCityListRelationFilter
    touristSpots?: ProductTouristSpotListRelationFilter
    wishlistedBy?: WishlistItemListRelationFilter
  }, "id">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrderInput | SortOrder
    description?: SortOrder
    heroImage?: SortOrder
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrderInput | SortOrder
    isQuickGetaway?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Product"> | string
    title?: StringWithAggregatesFilter<"Product"> | string
    subtitle?: StringNullableWithAggregatesFilter<"Product"> | string | null
    description?: StringWithAggregatesFilter<"Product"> | string
    heroImage?: StringWithAggregatesFilter<"Product"> | string
    durationDays?: IntWithAggregatesFilter<"Product"> | number
    packagePrice?: DecimalWithAggregatesFilter<"Product"> | Decimal | DecimalJsLike | number | string
    offerPrice?: DecimalNullableWithAggregatesFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolWithAggregatesFilter<"Product"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type WishlistItemWhereInput = {
    AND?: WishlistItemWhereInput | WishlistItemWhereInput[]
    OR?: WishlistItemWhereInput[]
    NOT?: WishlistItemWhereInput | WishlistItemWhereInput[]
    userId?: StringFilter<"WishlistItem"> | string
    productId?: StringFilter<"WishlistItem"> | string
    createdAt?: DateTimeFilter<"WishlistItem"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type WishlistItemOrderByWithRelationInput = {
    userId?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type WishlistItemWhereUniqueInput = Prisma.AtLeast<{
    userId_productId?: WishlistItemUserIdProductIdCompoundUniqueInput
    AND?: WishlistItemWhereInput | WishlistItemWhereInput[]
    OR?: WishlistItemWhereInput[]
    NOT?: WishlistItemWhereInput | WishlistItemWhereInput[]
    userId?: StringFilter<"WishlistItem"> | string
    productId?: StringFilter<"WishlistItem"> | string
    createdAt?: DateTimeFilter<"WishlistItem"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "userId_productId">

  export type WishlistItemOrderByWithAggregationInput = {
    userId?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    _count?: WishlistItemCountOrderByAggregateInput
    _max?: WishlistItemMaxOrderByAggregateInput
    _min?: WishlistItemMinOrderByAggregateInput
  }

  export type WishlistItemScalarWhereWithAggregatesInput = {
    AND?: WishlistItemScalarWhereWithAggregatesInput | WishlistItemScalarWhereWithAggregatesInput[]
    OR?: WishlistItemScalarWhereWithAggregatesInput[]
    NOT?: WishlistItemScalarWhereWithAggregatesInput | WishlistItemScalarWhereWithAggregatesInput[]
    userId?: StringWithAggregatesFilter<"WishlistItem"> | string
    productId?: StringWithAggregatesFilter<"WishlistItem"> | string
    createdAt?: DateTimeWithAggregatesFilter<"WishlistItem"> | Date | string
  }

  export type ProductPhotoWhereInput = {
    AND?: ProductPhotoWhereInput | ProductPhotoWhereInput[]
    OR?: ProductPhotoWhereInput[]
    NOT?: ProductPhotoWhereInput | ProductPhotoWhereInput[]
    id?: StringFilter<"ProductPhoto"> | string
    photo1?: StringFilter<"ProductPhoto"> | string
    photo2?: StringFilter<"ProductPhoto"> | string
    photo3?: StringFilter<"ProductPhoto"> | string
    photo4?: StringNullableFilter<"ProductPhoto"> | string | null
    productId?: StringFilter<"ProductPhoto"> | string
    createdAt?: DateTimeFilter<"ProductPhoto"> | Date | string
    updatedAt?: DateTimeFilter<"ProductPhoto"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type ProductPhotoOrderByWithRelationInput = {
    id?: SortOrder
    photo1?: SortOrder
    photo2?: SortOrder
    photo3?: SortOrder
    photo4?: SortOrderInput | SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type ProductPhotoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    productId?: string
    AND?: ProductPhotoWhereInput | ProductPhotoWhereInput[]
    OR?: ProductPhotoWhereInput[]
    NOT?: ProductPhotoWhereInput | ProductPhotoWhereInput[]
    photo1?: StringFilter<"ProductPhoto"> | string
    photo2?: StringFilter<"ProductPhoto"> | string
    photo3?: StringFilter<"ProductPhoto"> | string
    photo4?: StringNullableFilter<"ProductPhoto"> | string | null
    createdAt?: DateTimeFilter<"ProductPhoto"> | Date | string
    updatedAt?: DateTimeFilter<"ProductPhoto"> | Date | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id" | "productId">

  export type ProductPhotoOrderByWithAggregationInput = {
    id?: SortOrder
    photo1?: SortOrder
    photo2?: SortOrder
    photo3?: SortOrder
    photo4?: SortOrderInput | SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductPhotoCountOrderByAggregateInput
    _max?: ProductPhotoMaxOrderByAggregateInput
    _min?: ProductPhotoMinOrderByAggregateInput
  }

  export type ProductPhotoScalarWhereWithAggregatesInput = {
    AND?: ProductPhotoScalarWhereWithAggregatesInput | ProductPhotoScalarWhereWithAggregatesInput[]
    OR?: ProductPhotoScalarWhereWithAggregatesInput[]
    NOT?: ProductPhotoScalarWhereWithAggregatesInput | ProductPhotoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProductPhoto"> | string
    photo1?: StringWithAggregatesFilter<"ProductPhoto"> | string
    photo2?: StringWithAggregatesFilter<"ProductPhoto"> | string
    photo3?: StringWithAggregatesFilter<"ProductPhoto"> | string
    photo4?: StringNullableWithAggregatesFilter<"ProductPhoto"> | string | null
    productId?: StringWithAggregatesFilter<"ProductPhoto"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ProductPhoto"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProductPhoto"> | Date | string
  }

  export type ItineraryDayWhereInput = {
    AND?: ItineraryDayWhereInput | ItineraryDayWhereInput[]
    OR?: ItineraryDayWhereInput[]
    NOT?: ItineraryDayWhereInput | ItineraryDayWhereInput[]
    id?: StringFilter<"ItineraryDay"> | string
    dayNumber?: IntFilter<"ItineraryDay"> | number
    image?: StringNullableFilter<"ItineraryDay"> | string | null
    description?: StringFilter<"ItineraryDay"> | string
    productId?: StringFilter<"ItineraryDay"> | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type ItineraryDayOrderByWithRelationInput = {
    id?: SortOrder
    dayNumber?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrder
    productId?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type ItineraryDayWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ItineraryDayWhereInput | ItineraryDayWhereInput[]
    OR?: ItineraryDayWhereInput[]
    NOT?: ItineraryDayWhereInput | ItineraryDayWhereInput[]
    dayNumber?: IntFilter<"ItineraryDay"> | number
    image?: StringNullableFilter<"ItineraryDay"> | string | null
    description?: StringFilter<"ItineraryDay"> | string
    productId?: StringFilter<"ItineraryDay"> | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id">

  export type ItineraryDayOrderByWithAggregationInput = {
    id?: SortOrder
    dayNumber?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrder
    productId?: SortOrder
    _count?: ItineraryDayCountOrderByAggregateInput
    _avg?: ItineraryDayAvgOrderByAggregateInput
    _max?: ItineraryDayMaxOrderByAggregateInput
    _min?: ItineraryDayMinOrderByAggregateInput
    _sum?: ItineraryDaySumOrderByAggregateInput
  }

  export type ItineraryDayScalarWhereWithAggregatesInput = {
    AND?: ItineraryDayScalarWhereWithAggregatesInput | ItineraryDayScalarWhereWithAggregatesInput[]
    OR?: ItineraryDayScalarWhereWithAggregatesInput[]
    NOT?: ItineraryDayScalarWhereWithAggregatesInput | ItineraryDayScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ItineraryDay"> | string
    dayNumber?: IntWithAggregatesFilter<"ItineraryDay"> | number
    image?: StringNullableWithAggregatesFilter<"ItineraryDay"> | string | null
    description?: StringWithAggregatesFilter<"ItineraryDay"> | string
    productId?: StringWithAggregatesFilter<"ItineraryDay"> | string
  }

  export type DepartureDateWhereInput = {
    AND?: DepartureDateWhereInput | DepartureDateWhereInput[]
    OR?: DepartureDateWhereInput[]
    NOT?: DepartureDateWhereInput | DepartureDateWhereInput[]
    id?: StringFilter<"DepartureDate"> | string
    startDate?: DateTimeFilter<"DepartureDate"> | Date | string
    endDate?: DateTimeFilter<"DepartureDate"> | Date | string
    totalSeats?: IntFilter<"DepartureDate"> | number
    availableSeats?: IntFilter<"DepartureDate"> | number
    productId?: StringFilter<"DepartureDate"> | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type DepartureDateOrderByWithRelationInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    totalSeats?: SortOrder
    availableSeats?: SortOrder
    productId?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type DepartureDateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DepartureDateWhereInput | DepartureDateWhereInput[]
    OR?: DepartureDateWhereInput[]
    NOT?: DepartureDateWhereInput | DepartureDateWhereInput[]
    startDate?: DateTimeFilter<"DepartureDate"> | Date | string
    endDate?: DateTimeFilter<"DepartureDate"> | Date | string
    totalSeats?: IntFilter<"DepartureDate"> | number
    availableSeats?: IntFilter<"DepartureDate"> | number
    productId?: StringFilter<"DepartureDate"> | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id">

  export type DepartureDateOrderByWithAggregationInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    totalSeats?: SortOrder
    availableSeats?: SortOrder
    productId?: SortOrder
    _count?: DepartureDateCountOrderByAggregateInput
    _avg?: DepartureDateAvgOrderByAggregateInput
    _max?: DepartureDateMaxOrderByAggregateInput
    _min?: DepartureDateMinOrderByAggregateInput
    _sum?: DepartureDateSumOrderByAggregateInput
  }

  export type DepartureDateScalarWhereWithAggregatesInput = {
    AND?: DepartureDateScalarWhereWithAggregatesInput | DepartureDateScalarWhereWithAggregatesInput[]
    OR?: DepartureDateScalarWhereWithAggregatesInput[]
    NOT?: DepartureDateScalarWhereWithAggregatesInput | DepartureDateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DepartureDate"> | string
    startDate?: DateTimeWithAggregatesFilter<"DepartureDate"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"DepartureDate"> | Date | string
    totalSeats?: IntWithAggregatesFilter<"DepartureDate"> | number
    availableSeats?: IntWithAggregatesFilter<"DepartureDate"> | number
    productId?: StringWithAggregatesFilter<"DepartureDate"> | string
  }

  export type InclusionWhereInput = {
    AND?: InclusionWhereInput | InclusionWhereInput[]
    OR?: InclusionWhereInput[]
    NOT?: InclusionWhereInput | InclusionWhereInput[]
    id?: StringFilter<"Inclusion"> | string
    category?: EnumInclusionTypeFilter<"Inclusion"> | $Enums.InclusionType
    title?: StringFilter<"Inclusion"> | string
    description?: StringFilter<"Inclusion"> | string
    productId?: StringFilter<"Inclusion"> | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type InclusionOrderByWithRelationInput = {
    id?: SortOrder
    category?: SortOrder
    title?: SortOrder
    description?: SortOrder
    productId?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type InclusionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InclusionWhereInput | InclusionWhereInput[]
    OR?: InclusionWhereInput[]
    NOT?: InclusionWhereInput | InclusionWhereInput[]
    category?: EnumInclusionTypeFilter<"Inclusion"> | $Enums.InclusionType
    title?: StringFilter<"Inclusion"> | string
    description?: StringFilter<"Inclusion"> | string
    productId?: StringFilter<"Inclusion"> | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id">

  export type InclusionOrderByWithAggregationInput = {
    id?: SortOrder
    category?: SortOrder
    title?: SortOrder
    description?: SortOrder
    productId?: SortOrder
    _count?: InclusionCountOrderByAggregateInput
    _max?: InclusionMaxOrderByAggregateInput
    _min?: InclusionMinOrderByAggregateInput
  }

  export type InclusionScalarWhereWithAggregatesInput = {
    AND?: InclusionScalarWhereWithAggregatesInput | InclusionScalarWhereWithAggregatesInput[]
    OR?: InclusionScalarWhereWithAggregatesInput[]
    NOT?: InclusionScalarWhereWithAggregatesInput | InclusionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Inclusion"> | string
    category?: EnumInclusionTypeWithAggregatesFilter<"Inclusion"> | $Enums.InclusionType
    title?: StringWithAggregatesFilter<"Inclusion"> | string
    description?: StringWithAggregatesFilter<"Inclusion"> | string
    productId?: StringWithAggregatesFilter<"Inclusion"> | string
  }

  export type StateWhereInput = {
    AND?: StateWhereInput | StateWhereInput[]
    OR?: StateWhereInput[]
    NOT?: StateWhereInput | StateWhereInput[]
    id?: StringFilter<"State"> | string
    name?: StringFilter<"State"> | string
    slug?: StringFilter<"State"> | string
    image?: StringNullableFilter<"State"> | string | null
    description?: StringNullableFilter<"State"> | string | null
    createdAt?: DateTimeFilter<"State"> | Date | string
    updatedAt?: DateTimeFilter<"State"> | Date | string
    cities?: CityListRelationFilter
    products?: ProductStateListRelationFilter
  }

  export type StateOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    cities?: CityOrderByRelationAggregateInput
    products?: ProductStateOrderByRelationAggregateInput
  }

  export type StateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    slug?: string
    AND?: StateWhereInput | StateWhereInput[]
    OR?: StateWhereInput[]
    NOT?: StateWhereInput | StateWhereInput[]
    image?: StringNullableFilter<"State"> | string | null
    description?: StringNullableFilter<"State"> | string | null
    createdAt?: DateTimeFilter<"State"> | Date | string
    updatedAt?: DateTimeFilter<"State"> | Date | string
    cities?: CityListRelationFilter
    products?: ProductStateListRelationFilter
  }, "id" | "name" | "slug">

  export type StateOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: StateCountOrderByAggregateInput
    _max?: StateMaxOrderByAggregateInput
    _min?: StateMinOrderByAggregateInput
  }

  export type StateScalarWhereWithAggregatesInput = {
    AND?: StateScalarWhereWithAggregatesInput | StateScalarWhereWithAggregatesInput[]
    OR?: StateScalarWhereWithAggregatesInput[]
    NOT?: StateScalarWhereWithAggregatesInput | StateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"State"> | string
    name?: StringWithAggregatesFilter<"State"> | string
    slug?: StringWithAggregatesFilter<"State"> | string
    image?: StringNullableWithAggregatesFilter<"State"> | string | null
    description?: StringNullableWithAggregatesFilter<"State"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"State"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"State"> | Date | string
  }

  export type CityWhereInput = {
    AND?: CityWhereInput | CityWhereInput[]
    OR?: CityWhereInput[]
    NOT?: CityWhereInput | CityWhereInput[]
    id?: StringFilter<"City"> | string
    name?: StringFilter<"City"> | string
    slug?: StringFilter<"City"> | string
    stateId?: StringFilter<"City"> | string
    image?: StringNullableFilter<"City"> | string | null
    description?: StringNullableFilter<"City"> | string | null
    createdAt?: DateTimeFilter<"City"> | Date | string
    updatedAt?: DateTimeFilter<"City"> | Date | string
    state?: XOR<StateScalarRelationFilter, StateWhereInput>
    spots?: TouristSpotListRelationFilter
    products?: ProductCityListRelationFilter
  }

  export type CityOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    stateId?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    state?: StateOrderByWithRelationInput
    spots?: TouristSpotOrderByRelationAggregateInput
    products?: ProductCityOrderByRelationAggregateInput
  }

  export type CityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    stateId_slug?: CityStateIdSlugCompoundUniqueInput
    AND?: CityWhereInput | CityWhereInput[]
    OR?: CityWhereInput[]
    NOT?: CityWhereInput | CityWhereInput[]
    name?: StringFilter<"City"> | string
    slug?: StringFilter<"City"> | string
    stateId?: StringFilter<"City"> | string
    image?: StringNullableFilter<"City"> | string | null
    description?: StringNullableFilter<"City"> | string | null
    createdAt?: DateTimeFilter<"City"> | Date | string
    updatedAt?: DateTimeFilter<"City"> | Date | string
    state?: XOR<StateScalarRelationFilter, StateWhereInput>
    spots?: TouristSpotListRelationFilter
    products?: ProductCityListRelationFilter
  }, "id" | "stateId_slug">

  export type CityOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    stateId?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CityCountOrderByAggregateInput
    _max?: CityMaxOrderByAggregateInput
    _min?: CityMinOrderByAggregateInput
  }

  export type CityScalarWhereWithAggregatesInput = {
    AND?: CityScalarWhereWithAggregatesInput | CityScalarWhereWithAggregatesInput[]
    OR?: CityScalarWhereWithAggregatesInput[]
    NOT?: CityScalarWhereWithAggregatesInput | CityScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"City"> | string
    name?: StringWithAggregatesFilter<"City"> | string
    slug?: StringWithAggregatesFilter<"City"> | string
    stateId?: StringWithAggregatesFilter<"City"> | string
    image?: StringNullableWithAggregatesFilter<"City"> | string | null
    description?: StringNullableWithAggregatesFilter<"City"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"City"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"City"> | Date | string
  }

  export type TouristSpotWhereInput = {
    AND?: TouristSpotWhereInput | TouristSpotWhereInput[]
    OR?: TouristSpotWhereInput[]
    NOT?: TouristSpotWhereInput | TouristSpotWhereInput[]
    id?: StringFilter<"TouristSpot"> | string
    name?: StringFilter<"TouristSpot"> | string
    slug?: StringFilter<"TouristSpot"> | string
    cityId?: StringFilter<"TouristSpot"> | string
    image?: StringNullableFilter<"TouristSpot"> | string | null
    description?: StringNullableFilter<"TouristSpot"> | string | null
    createdAt?: DateTimeFilter<"TouristSpot"> | Date | string
    updatedAt?: DateTimeFilter<"TouristSpot"> | Date | string
    city?: XOR<CityScalarRelationFilter, CityWhereInput>
    products?: ProductTouristSpotListRelationFilter
  }

  export type TouristSpotOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    cityId?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    city?: CityOrderByWithRelationInput
    products?: ProductTouristSpotOrderByRelationAggregateInput
  }

  export type TouristSpotWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    cityId_slug?: TouristSpotCityIdSlugCompoundUniqueInput
    AND?: TouristSpotWhereInput | TouristSpotWhereInput[]
    OR?: TouristSpotWhereInput[]
    NOT?: TouristSpotWhereInput | TouristSpotWhereInput[]
    name?: StringFilter<"TouristSpot"> | string
    slug?: StringFilter<"TouristSpot"> | string
    cityId?: StringFilter<"TouristSpot"> | string
    image?: StringNullableFilter<"TouristSpot"> | string | null
    description?: StringNullableFilter<"TouristSpot"> | string | null
    createdAt?: DateTimeFilter<"TouristSpot"> | Date | string
    updatedAt?: DateTimeFilter<"TouristSpot"> | Date | string
    city?: XOR<CityScalarRelationFilter, CityWhereInput>
    products?: ProductTouristSpotListRelationFilter
  }, "id" | "cityId_slug">

  export type TouristSpotOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    cityId?: SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TouristSpotCountOrderByAggregateInput
    _max?: TouristSpotMaxOrderByAggregateInput
    _min?: TouristSpotMinOrderByAggregateInput
  }

  export type TouristSpotScalarWhereWithAggregatesInput = {
    AND?: TouristSpotScalarWhereWithAggregatesInput | TouristSpotScalarWhereWithAggregatesInput[]
    OR?: TouristSpotScalarWhereWithAggregatesInput[]
    NOT?: TouristSpotScalarWhereWithAggregatesInput | TouristSpotScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TouristSpot"> | string
    name?: StringWithAggregatesFilter<"TouristSpot"> | string
    slug?: StringWithAggregatesFilter<"TouristSpot"> | string
    cityId?: StringWithAggregatesFilter<"TouristSpot"> | string
    image?: StringNullableWithAggregatesFilter<"TouristSpot"> | string | null
    description?: StringNullableWithAggregatesFilter<"TouristSpot"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"TouristSpot"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TouristSpot"> | Date | string
  }

  export type ProductStateWhereInput = {
    AND?: ProductStateWhereInput | ProductStateWhereInput[]
    OR?: ProductStateWhereInput[]
    NOT?: ProductStateWhereInput | ProductStateWhereInput[]
    productId?: StringFilter<"ProductState"> | string
    stateId?: StringFilter<"ProductState"> | string
    order?: IntFilter<"ProductState"> | number
    isPrimary?: BoolFilter<"ProductState"> | boolean
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    state?: XOR<StateScalarRelationFilter, StateWhereInput>
  }

  export type ProductStateOrderByWithRelationInput = {
    productId?: SortOrder
    stateId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
    product?: ProductOrderByWithRelationInput
    state?: StateOrderByWithRelationInput
  }

  export type ProductStateWhereUniqueInput = Prisma.AtLeast<{
    productId_stateId?: ProductStateProductIdStateIdCompoundUniqueInput
    AND?: ProductStateWhereInput | ProductStateWhereInput[]
    OR?: ProductStateWhereInput[]
    NOT?: ProductStateWhereInput | ProductStateWhereInput[]
    productId?: StringFilter<"ProductState"> | string
    stateId?: StringFilter<"ProductState"> | string
    order?: IntFilter<"ProductState"> | number
    isPrimary?: BoolFilter<"ProductState"> | boolean
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    state?: XOR<StateScalarRelationFilter, StateWhereInput>
  }, "productId_stateId">

  export type ProductStateOrderByWithAggregationInput = {
    productId?: SortOrder
    stateId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
    _count?: ProductStateCountOrderByAggregateInput
    _avg?: ProductStateAvgOrderByAggregateInput
    _max?: ProductStateMaxOrderByAggregateInput
    _min?: ProductStateMinOrderByAggregateInput
    _sum?: ProductStateSumOrderByAggregateInput
  }

  export type ProductStateScalarWhereWithAggregatesInput = {
    AND?: ProductStateScalarWhereWithAggregatesInput | ProductStateScalarWhereWithAggregatesInput[]
    OR?: ProductStateScalarWhereWithAggregatesInput[]
    NOT?: ProductStateScalarWhereWithAggregatesInput | ProductStateScalarWhereWithAggregatesInput[]
    productId?: StringWithAggregatesFilter<"ProductState"> | string
    stateId?: StringWithAggregatesFilter<"ProductState"> | string
    order?: IntWithAggregatesFilter<"ProductState"> | number
    isPrimary?: BoolWithAggregatesFilter<"ProductState"> | boolean
  }

  export type ProductCityWhereInput = {
    AND?: ProductCityWhereInput | ProductCityWhereInput[]
    OR?: ProductCityWhereInput[]
    NOT?: ProductCityWhereInput | ProductCityWhereInput[]
    productId?: StringFilter<"ProductCity"> | string
    cityId?: StringFilter<"ProductCity"> | string
    order?: IntFilter<"ProductCity"> | number
    isPrimary?: BoolFilter<"ProductCity"> | boolean
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    city?: XOR<CityScalarRelationFilter, CityWhereInput>
  }

  export type ProductCityOrderByWithRelationInput = {
    productId?: SortOrder
    cityId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
    product?: ProductOrderByWithRelationInput
    city?: CityOrderByWithRelationInput
  }

  export type ProductCityWhereUniqueInput = Prisma.AtLeast<{
    productId_cityId?: ProductCityProductIdCityIdCompoundUniqueInput
    AND?: ProductCityWhereInput | ProductCityWhereInput[]
    OR?: ProductCityWhereInput[]
    NOT?: ProductCityWhereInput | ProductCityWhereInput[]
    productId?: StringFilter<"ProductCity"> | string
    cityId?: StringFilter<"ProductCity"> | string
    order?: IntFilter<"ProductCity"> | number
    isPrimary?: BoolFilter<"ProductCity"> | boolean
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    city?: XOR<CityScalarRelationFilter, CityWhereInput>
  }, "productId_cityId">

  export type ProductCityOrderByWithAggregationInput = {
    productId?: SortOrder
    cityId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
    _count?: ProductCityCountOrderByAggregateInput
    _avg?: ProductCityAvgOrderByAggregateInput
    _max?: ProductCityMaxOrderByAggregateInput
    _min?: ProductCityMinOrderByAggregateInput
    _sum?: ProductCitySumOrderByAggregateInput
  }

  export type ProductCityScalarWhereWithAggregatesInput = {
    AND?: ProductCityScalarWhereWithAggregatesInput | ProductCityScalarWhereWithAggregatesInput[]
    OR?: ProductCityScalarWhereWithAggregatesInput[]
    NOT?: ProductCityScalarWhereWithAggregatesInput | ProductCityScalarWhereWithAggregatesInput[]
    productId?: StringWithAggregatesFilter<"ProductCity"> | string
    cityId?: StringWithAggregatesFilter<"ProductCity"> | string
    order?: IntWithAggregatesFilter<"ProductCity"> | number
    isPrimary?: BoolWithAggregatesFilter<"ProductCity"> | boolean
  }

  export type ProductTouristSpotWhereInput = {
    AND?: ProductTouristSpotWhereInput | ProductTouristSpotWhereInput[]
    OR?: ProductTouristSpotWhereInput[]
    NOT?: ProductTouristSpotWhereInput | ProductTouristSpotWhereInput[]
    productId?: StringFilter<"ProductTouristSpot"> | string
    touristSpotId?: StringFilter<"ProductTouristSpot"> | string
    order?: IntFilter<"ProductTouristSpot"> | number
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    touristSpot?: XOR<TouristSpotScalarRelationFilter, TouristSpotWhereInput>
  }

  export type ProductTouristSpotOrderByWithRelationInput = {
    productId?: SortOrder
    touristSpotId?: SortOrder
    order?: SortOrder
    product?: ProductOrderByWithRelationInput
    touristSpot?: TouristSpotOrderByWithRelationInput
  }

  export type ProductTouristSpotWhereUniqueInput = Prisma.AtLeast<{
    productId_touristSpotId?: ProductTouristSpotProductIdTouristSpotIdCompoundUniqueInput
    AND?: ProductTouristSpotWhereInput | ProductTouristSpotWhereInput[]
    OR?: ProductTouristSpotWhereInput[]
    NOT?: ProductTouristSpotWhereInput | ProductTouristSpotWhereInput[]
    productId?: StringFilter<"ProductTouristSpot"> | string
    touristSpotId?: StringFilter<"ProductTouristSpot"> | string
    order?: IntFilter<"ProductTouristSpot"> | number
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    touristSpot?: XOR<TouristSpotScalarRelationFilter, TouristSpotWhereInput>
  }, "productId_touristSpotId">

  export type ProductTouristSpotOrderByWithAggregationInput = {
    productId?: SortOrder
    touristSpotId?: SortOrder
    order?: SortOrder
    _count?: ProductTouristSpotCountOrderByAggregateInput
    _avg?: ProductTouristSpotAvgOrderByAggregateInput
    _max?: ProductTouristSpotMaxOrderByAggregateInput
    _min?: ProductTouristSpotMinOrderByAggregateInput
    _sum?: ProductTouristSpotSumOrderByAggregateInput
  }

  export type ProductTouristSpotScalarWhereWithAggregatesInput = {
    AND?: ProductTouristSpotScalarWhereWithAggregatesInput | ProductTouristSpotScalarWhereWithAggregatesInput[]
    OR?: ProductTouristSpotScalarWhereWithAggregatesInput[]
    NOT?: ProductTouristSpotScalarWhereWithAggregatesInput | ProductTouristSpotScalarWhereWithAggregatesInput[]
    productId?: StringWithAggregatesFilter<"ProductTouristSpot"> | string
    touristSpotId?: StringWithAggregatesFilter<"ProductTouristSpot"> | string
    order?: IntWithAggregatesFilter<"ProductTouristSpot"> | number
  }

  export type UserCreateInput = {
    id?: string
    email: string
    firstName?: string | null
    lastName?: string | null
    password?: string | null
    googleId?: string | null
    avatar?: string | null
    is_verified?: boolean
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    wishlist?: WishlistItemCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    firstName?: string | null
    lastName?: string | null
    password?: string | null
    googleId?: string | null
    avatar?: string | null
    is_verified?: boolean
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    wishlist?: WishlistItemUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    wishlist?: WishlistItemUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    wishlist?: WishlistItemUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    firstName?: string | null
    lastName?: string | null
    password?: string | null
    googleId?: string | null
    avatar?: string | null
    is_verified?: boolean
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailVerificationCreateInput = {
    id?: string
    email: string
    otp_hash: string
    attempts?: number
    max_attempts?: number
    expires_at: Date | string
    created_at?: Date | string
  }

  export type EmailVerificationUncheckedCreateInput = {
    id?: string
    email: string
    otp_hash: string
    attempts?: number
    max_attempts?: number
    expires_at: Date | string
    created_at?: Date | string
  }

  export type EmailVerificationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    otp_hash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    max_attempts?: IntFieldUpdateOperationsInput | number
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailVerificationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    otp_hash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    max_attempts?: IntFieldUpdateOperationsInput | number
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailVerificationCreateManyInput = {
    id?: string
    email: string
    otp_hash: string
    attempts?: number
    max_attempts?: number
    expires_at: Date | string
    created_at?: Date | string
  }

  export type EmailVerificationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    otp_hash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    max_attempts?: IntFieldUpdateOperationsInput | number
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailVerificationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    otp_hash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    max_attempts?: IntFieldUpdateOperationsInput | number
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WishlistItemCreateInput = {
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutWishlistInput
    product: ProductCreateNestedOneWithoutWishlistedByInput
  }

  export type WishlistItemUncheckedCreateInput = {
    userId: string
    productId: string
    createdAt?: Date | string
  }

  export type WishlistItemUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWishlistNestedInput
    product?: ProductUpdateOneRequiredWithoutWishlistedByNestedInput
  }

  export type WishlistItemUncheckedUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WishlistItemCreateManyInput = {
    userId: string
    productId: string
    createdAt?: Date | string
  }

  export type WishlistItemUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WishlistItemUncheckedUpdateManyInput = {
    userId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPhotoCreateInput = {
    id?: string
    photo1: string
    photo2: string
    photo3: string
    photo4?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutGalleryInput
  }

  export type ProductPhotoUncheckedCreateInput = {
    id?: string
    photo1: string
    photo2: string
    photo3: string
    photo4?: string | null
    productId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductPhotoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    photo1?: StringFieldUpdateOperationsInput | string
    photo2?: StringFieldUpdateOperationsInput | string
    photo3?: StringFieldUpdateOperationsInput | string
    photo4?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutGalleryNestedInput
  }

  export type ProductPhotoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    photo1?: StringFieldUpdateOperationsInput | string
    photo2?: StringFieldUpdateOperationsInput | string
    photo3?: StringFieldUpdateOperationsInput | string
    photo4?: NullableStringFieldUpdateOperationsInput | string | null
    productId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPhotoCreateManyInput = {
    id?: string
    photo1: string
    photo2: string
    photo3: string
    photo4?: string | null
    productId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductPhotoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    photo1?: StringFieldUpdateOperationsInput | string
    photo2?: StringFieldUpdateOperationsInput | string
    photo3?: StringFieldUpdateOperationsInput | string
    photo4?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPhotoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    photo1?: StringFieldUpdateOperationsInput | string
    photo2?: StringFieldUpdateOperationsInput | string
    photo3?: StringFieldUpdateOperationsInput | string
    photo4?: NullableStringFieldUpdateOperationsInput | string | null
    productId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItineraryDayCreateInput = {
    id?: string
    dayNumber: number
    image?: string | null
    description: string
    product: ProductCreateNestedOneWithoutItineraryDaysInput
  }

  export type ItineraryDayUncheckedCreateInput = {
    id?: string
    dayNumber: number
    image?: string | null
    description: string
    productId: string
  }

  export type ItineraryDayUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    product?: ProductUpdateOneRequiredWithoutItineraryDaysNestedInput
  }

  export type ItineraryDayUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
  }

  export type ItineraryDayCreateManyInput = {
    id?: string
    dayNumber: number
    image?: string | null
    description: string
    productId: string
  }

  export type ItineraryDayUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
  }

  export type ItineraryDayUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
  }

  export type DepartureDateCreateInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    totalSeats?: number
    availableSeats?: number
    product: ProductCreateNestedOneWithoutDeparturesInput
  }

  export type DepartureDateUncheckedCreateInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    totalSeats?: number
    availableSeats?: number
    productId: string
  }

  export type DepartureDateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutDeparturesNestedInput
  }

  export type DepartureDateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
    productId?: StringFieldUpdateOperationsInput | string
  }

  export type DepartureDateCreateManyInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    totalSeats?: number
    availableSeats?: number
    productId: string
  }

  export type DepartureDateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
  }

  export type DepartureDateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
    productId?: StringFieldUpdateOperationsInput | string
  }

  export type InclusionCreateInput = {
    id?: string
    category: $Enums.InclusionType
    title: string
    description: string
    product: ProductCreateNestedOneWithoutInclusionsInput
  }

  export type InclusionUncheckedCreateInput = {
    id?: string
    category: $Enums.InclusionType
    title: string
    description: string
    productId: string
  }

  export type InclusionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    product?: ProductUpdateOneRequiredWithoutInclusionsNestedInput
  }

  export type InclusionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
  }

  export type InclusionCreateManyInput = {
    id?: string
    category: $Enums.InclusionType
    title: string
    description: string
    productId: string
  }

  export type InclusionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type InclusionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
  }

  export type StateCreateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    cities?: CityCreateNestedManyWithoutStateInput
    products?: ProductStateCreateNestedManyWithoutStateInput
  }

  export type StateUncheckedCreateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    cities?: CityUncheckedCreateNestedManyWithoutStateInput
    products?: ProductStateUncheckedCreateNestedManyWithoutStateInput
  }

  export type StateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cities?: CityUpdateManyWithoutStateNestedInput
    products?: ProductStateUpdateManyWithoutStateNestedInput
  }

  export type StateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cities?: CityUncheckedUpdateManyWithoutStateNestedInput
    products?: ProductStateUncheckedUpdateManyWithoutStateNestedInput
  }

  export type StateCreateManyInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type StateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CityCreateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    state: StateCreateNestedOneWithoutCitiesInput
    spots?: TouristSpotCreateNestedManyWithoutCityInput
    products?: ProductCityCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateInput = {
    id?: string
    name: string
    slug: string
    stateId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    spots?: TouristSpotUncheckedCreateNestedManyWithoutCityInput
    products?: ProductCityUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    state?: StateUpdateOneRequiredWithoutCitiesNestedInput
    spots?: TouristSpotUpdateManyWithoutCityNestedInput
    products?: ProductCityUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    stateId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    spots?: TouristSpotUncheckedUpdateManyWithoutCityNestedInput
    products?: ProductCityUncheckedUpdateManyWithoutCityNestedInput
  }

  export type CityCreateManyInput = {
    id?: string
    name: string
    slug: string
    stateId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    stateId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TouristSpotCreateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    city: CityCreateNestedOneWithoutSpotsInput
    products?: ProductTouristSpotCreateNestedManyWithoutTouristSpotInput
  }

  export type TouristSpotUncheckedCreateInput = {
    id?: string
    name: string
    slug: string
    cityId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ProductTouristSpotUncheckedCreateNestedManyWithoutTouristSpotInput
  }

  export type TouristSpotUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutSpotsNestedInput
    products?: ProductTouristSpotUpdateManyWithoutTouristSpotNestedInput
  }

  export type TouristSpotUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    cityId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ProductTouristSpotUncheckedUpdateManyWithoutTouristSpotNestedInput
  }

  export type TouristSpotCreateManyInput = {
    id?: string
    name: string
    slug: string
    cityId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TouristSpotUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TouristSpotUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    cityId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductStateCreateInput = {
    order?: number
    isPrimary?: boolean
    product: ProductCreateNestedOneWithoutStatesInput
    state: StateCreateNestedOneWithoutProductsInput
  }

  export type ProductStateUncheckedCreateInput = {
    productId: string
    stateId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductStateUpdateInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
    product?: ProductUpdateOneRequiredWithoutStatesNestedInput
    state?: StateUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductStateUncheckedUpdateInput = {
    productId?: StringFieldUpdateOperationsInput | string
    stateId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductStateCreateManyInput = {
    productId: string
    stateId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductStateUpdateManyMutationInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductStateUncheckedUpdateManyInput = {
    productId?: StringFieldUpdateOperationsInput | string
    stateId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductCityCreateInput = {
    order?: number
    isPrimary?: boolean
    product: ProductCreateNestedOneWithoutCitiesInput
    city: CityCreateNestedOneWithoutProductsInput
  }

  export type ProductCityUncheckedCreateInput = {
    productId: string
    cityId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductCityUpdateInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
    product?: ProductUpdateOneRequiredWithoutCitiesNestedInput
    city?: CityUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductCityUncheckedUpdateInput = {
    productId?: StringFieldUpdateOperationsInput | string
    cityId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductCityCreateManyInput = {
    productId: string
    cityId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductCityUpdateManyMutationInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductCityUncheckedUpdateManyInput = {
    productId?: StringFieldUpdateOperationsInput | string
    cityId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductTouristSpotCreateInput = {
    order?: number
    product: ProductCreateNestedOneWithoutTouristSpotsInput
    touristSpot: TouristSpotCreateNestedOneWithoutProductsInput
  }

  export type ProductTouristSpotUncheckedCreateInput = {
    productId: string
    touristSpotId: string
    order?: number
  }

  export type ProductTouristSpotUpdateInput = {
    order?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutTouristSpotsNestedInput
    touristSpot?: TouristSpotUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductTouristSpotUncheckedUpdateInput = {
    productId?: StringFieldUpdateOperationsInput | string
    touristSpotId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductTouristSpotCreateManyInput = {
    productId: string
    touristSpotId: string
    order?: number
  }

  export type ProductTouristSpotUpdateManyMutationInput = {
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductTouristSpotUncheckedUpdateManyInput = {
    productId?: StringFieldUpdateOperationsInput | string
    touristSpotId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type WishlistItemListRelationFilter = {
    every?: WishlistItemWhereInput
    some?: WishlistItemWhereInput
    none?: WishlistItemWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WishlistItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    password?: SortOrder
    googleId?: SortOrder
    avatar?: SortOrder
    is_verified?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    password?: SortOrder
    googleId?: SortOrder
    avatar?: SortOrder
    is_verified?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    password?: SortOrder
    googleId?: SortOrder
    avatar?: SortOrder
    is_verified?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EmailVerificationCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    otp_hash?: SortOrder
    attempts?: SortOrder
    max_attempts?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
  }

  export type EmailVerificationAvgOrderByAggregateInput = {
    attempts?: SortOrder
    max_attempts?: SortOrder
  }

  export type EmailVerificationMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    otp_hash?: SortOrder
    attempts?: SortOrder
    max_attempts?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
  }

  export type EmailVerificationMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    otp_hash?: SortOrder
    attempts?: SortOrder
    max_attempts?: SortOrder
    expires_at?: SortOrder
    created_at?: SortOrder
  }

  export type EmailVerificationSumOrderByAggregateInput = {
    attempts?: SortOrder
    max_attempts?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type ItineraryDayListRelationFilter = {
    every?: ItineraryDayWhereInput
    some?: ItineraryDayWhereInput
    none?: ItineraryDayWhereInput
  }

  export type DepartureDateListRelationFilter = {
    every?: DepartureDateWhereInput
    some?: DepartureDateWhereInput
    none?: DepartureDateWhereInput
  }

  export type InclusionListRelationFilter = {
    every?: InclusionWhereInput
    some?: InclusionWhereInput
    none?: InclusionWhereInput
  }

  export type ProductPhotoNullableScalarRelationFilter = {
    is?: ProductPhotoWhereInput | null
    isNot?: ProductPhotoWhereInput | null
  }

  export type ProductStateListRelationFilter = {
    every?: ProductStateWhereInput
    some?: ProductStateWhereInput
    none?: ProductStateWhereInput
  }

  export type ProductCityListRelationFilter = {
    every?: ProductCityWhereInput
    some?: ProductCityWhereInput
    none?: ProductCityWhereInput
  }

  export type ProductTouristSpotListRelationFilter = {
    every?: ProductTouristSpotWhereInput
    some?: ProductTouristSpotWhereInput
    none?: ProductTouristSpotWhereInput
  }

  export type ItineraryDayOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DepartureDateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InclusionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductStateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductTouristSpotOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrder
    description?: SortOrder
    heroImage?: SortOrder
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrder
    isQuickGetaway?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrder
    description?: SortOrder
    heroImage?: SortOrder
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrder
    isQuickGetaway?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    subtitle?: SortOrder
    description?: SortOrder
    heroImage?: SortOrder
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrder
    isQuickGetaway?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    durationDays?: SortOrder
    packagePrice?: SortOrder
    offerPrice?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type WishlistItemUserIdProductIdCompoundUniqueInput = {
    userId: string
    productId: string
  }

  export type WishlistItemCountOrderByAggregateInput = {
    userId?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
  }

  export type WishlistItemMaxOrderByAggregateInput = {
    userId?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
  }

  export type WishlistItemMinOrderByAggregateInput = {
    userId?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductPhotoCountOrderByAggregateInput = {
    id?: SortOrder
    photo1?: SortOrder
    photo2?: SortOrder
    photo3?: SortOrder
    photo4?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductPhotoMaxOrderByAggregateInput = {
    id?: SortOrder
    photo1?: SortOrder
    photo2?: SortOrder
    photo3?: SortOrder
    photo4?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductPhotoMinOrderByAggregateInput = {
    id?: SortOrder
    photo1?: SortOrder
    photo2?: SortOrder
    photo3?: SortOrder
    photo4?: SortOrder
    productId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ItineraryDayCountOrderByAggregateInput = {
    id?: SortOrder
    dayNumber?: SortOrder
    image?: SortOrder
    description?: SortOrder
    productId?: SortOrder
  }

  export type ItineraryDayAvgOrderByAggregateInput = {
    dayNumber?: SortOrder
  }

  export type ItineraryDayMaxOrderByAggregateInput = {
    id?: SortOrder
    dayNumber?: SortOrder
    image?: SortOrder
    description?: SortOrder
    productId?: SortOrder
  }

  export type ItineraryDayMinOrderByAggregateInput = {
    id?: SortOrder
    dayNumber?: SortOrder
    image?: SortOrder
    description?: SortOrder
    productId?: SortOrder
  }

  export type ItineraryDaySumOrderByAggregateInput = {
    dayNumber?: SortOrder
  }

  export type DepartureDateCountOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    totalSeats?: SortOrder
    availableSeats?: SortOrder
    productId?: SortOrder
  }

  export type DepartureDateAvgOrderByAggregateInput = {
    totalSeats?: SortOrder
    availableSeats?: SortOrder
  }

  export type DepartureDateMaxOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    totalSeats?: SortOrder
    availableSeats?: SortOrder
    productId?: SortOrder
  }

  export type DepartureDateMinOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    totalSeats?: SortOrder
    availableSeats?: SortOrder
    productId?: SortOrder
  }

  export type DepartureDateSumOrderByAggregateInput = {
    totalSeats?: SortOrder
    availableSeats?: SortOrder
  }

  export type EnumInclusionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InclusionType | EnumInclusionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInclusionTypeFilter<$PrismaModel> | $Enums.InclusionType
  }

  export type InclusionCountOrderByAggregateInput = {
    id?: SortOrder
    category?: SortOrder
    title?: SortOrder
    description?: SortOrder
    productId?: SortOrder
  }

  export type InclusionMaxOrderByAggregateInput = {
    id?: SortOrder
    category?: SortOrder
    title?: SortOrder
    description?: SortOrder
    productId?: SortOrder
  }

  export type InclusionMinOrderByAggregateInput = {
    id?: SortOrder
    category?: SortOrder
    title?: SortOrder
    description?: SortOrder
    productId?: SortOrder
  }

  export type EnumInclusionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InclusionType | EnumInclusionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInclusionTypeWithAggregatesFilter<$PrismaModel> | $Enums.InclusionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInclusionTypeFilter<$PrismaModel>
    _max?: NestedEnumInclusionTypeFilter<$PrismaModel>
  }

  export type CityListRelationFilter = {
    every?: CityWhereInput
    some?: CityWhereInput
    none?: CityWhereInput
  }

  export type CityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StateCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StateMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StateMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StateScalarRelationFilter = {
    is?: StateWhereInput
    isNot?: StateWhereInput
  }

  export type TouristSpotListRelationFilter = {
    every?: TouristSpotWhereInput
    some?: TouristSpotWhereInput
    none?: TouristSpotWhereInput
  }

  export type TouristSpotOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CityStateIdSlugCompoundUniqueInput = {
    stateId: string
    slug: string
  }

  export type CityCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    stateId?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CityMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    stateId?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CityMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    stateId?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CityScalarRelationFilter = {
    is?: CityWhereInput
    isNot?: CityWhereInput
  }

  export type TouristSpotCityIdSlugCompoundUniqueInput = {
    cityId: string
    slug: string
  }

  export type TouristSpotCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    cityId?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TouristSpotMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    cityId?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TouristSpotMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    cityId?: SortOrder
    image?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductStateProductIdStateIdCompoundUniqueInput = {
    productId: string
    stateId: string
  }

  export type ProductStateCountOrderByAggregateInput = {
    productId?: SortOrder
    stateId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
  }

  export type ProductStateAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ProductStateMaxOrderByAggregateInput = {
    productId?: SortOrder
    stateId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
  }

  export type ProductStateMinOrderByAggregateInput = {
    productId?: SortOrder
    stateId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
  }

  export type ProductStateSumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ProductCityProductIdCityIdCompoundUniqueInput = {
    productId: string
    cityId: string
  }

  export type ProductCityCountOrderByAggregateInput = {
    productId?: SortOrder
    cityId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
  }

  export type ProductCityAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ProductCityMaxOrderByAggregateInput = {
    productId?: SortOrder
    cityId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
  }

  export type ProductCityMinOrderByAggregateInput = {
    productId?: SortOrder
    cityId?: SortOrder
    order?: SortOrder
    isPrimary?: SortOrder
  }

  export type ProductCitySumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type TouristSpotScalarRelationFilter = {
    is?: TouristSpotWhereInput
    isNot?: TouristSpotWhereInput
  }

  export type ProductTouristSpotProductIdTouristSpotIdCompoundUniqueInput = {
    productId: string
    touristSpotId: string
  }

  export type ProductTouristSpotCountOrderByAggregateInput = {
    productId?: SortOrder
    touristSpotId?: SortOrder
    order?: SortOrder
  }

  export type ProductTouristSpotAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ProductTouristSpotMaxOrderByAggregateInput = {
    productId?: SortOrder
    touristSpotId?: SortOrder
    order?: SortOrder
  }

  export type ProductTouristSpotMinOrderByAggregateInput = {
    productId?: SortOrder
    touristSpotId?: SortOrder
    order?: SortOrder
  }

  export type ProductTouristSpotSumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type WishlistItemCreateNestedManyWithoutUserInput = {
    create?: XOR<WishlistItemCreateWithoutUserInput, WishlistItemUncheckedCreateWithoutUserInput> | WishlistItemCreateWithoutUserInput[] | WishlistItemUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutUserInput | WishlistItemCreateOrConnectWithoutUserInput[]
    createMany?: WishlistItemCreateManyUserInputEnvelope
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
  }

  export type WishlistItemUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<WishlistItemCreateWithoutUserInput, WishlistItemUncheckedCreateWithoutUserInput> | WishlistItemCreateWithoutUserInput[] | WishlistItemUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutUserInput | WishlistItemCreateOrConnectWithoutUserInput[]
    createMany?: WishlistItemCreateManyUserInputEnvelope
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type WishlistItemUpdateManyWithoutUserNestedInput = {
    create?: XOR<WishlistItemCreateWithoutUserInput, WishlistItemUncheckedCreateWithoutUserInput> | WishlistItemCreateWithoutUserInput[] | WishlistItemUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutUserInput | WishlistItemCreateOrConnectWithoutUserInput[]
    upsert?: WishlistItemUpsertWithWhereUniqueWithoutUserInput | WishlistItemUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WishlistItemCreateManyUserInputEnvelope
    set?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    disconnect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    delete?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    update?: WishlistItemUpdateWithWhereUniqueWithoutUserInput | WishlistItemUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WishlistItemUpdateManyWithWhereWithoutUserInput | WishlistItemUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WishlistItemScalarWhereInput | WishlistItemScalarWhereInput[]
  }

  export type WishlistItemUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<WishlistItemCreateWithoutUserInput, WishlistItemUncheckedCreateWithoutUserInput> | WishlistItemCreateWithoutUserInput[] | WishlistItemUncheckedCreateWithoutUserInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutUserInput | WishlistItemCreateOrConnectWithoutUserInput[]
    upsert?: WishlistItemUpsertWithWhereUniqueWithoutUserInput | WishlistItemUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: WishlistItemCreateManyUserInputEnvelope
    set?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    disconnect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    delete?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    update?: WishlistItemUpdateWithWhereUniqueWithoutUserInput | WishlistItemUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: WishlistItemUpdateManyWithWhereWithoutUserInput | WishlistItemUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: WishlistItemScalarWhereInput | WishlistItemScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ItineraryDayCreateNestedManyWithoutProductInput = {
    create?: XOR<ItineraryDayCreateWithoutProductInput, ItineraryDayUncheckedCreateWithoutProductInput> | ItineraryDayCreateWithoutProductInput[] | ItineraryDayUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ItineraryDayCreateOrConnectWithoutProductInput | ItineraryDayCreateOrConnectWithoutProductInput[]
    createMany?: ItineraryDayCreateManyProductInputEnvelope
    connect?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
  }

  export type DepartureDateCreateNestedManyWithoutProductInput = {
    create?: XOR<DepartureDateCreateWithoutProductInput, DepartureDateUncheckedCreateWithoutProductInput> | DepartureDateCreateWithoutProductInput[] | DepartureDateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: DepartureDateCreateOrConnectWithoutProductInput | DepartureDateCreateOrConnectWithoutProductInput[]
    createMany?: DepartureDateCreateManyProductInputEnvelope
    connect?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
  }

  export type InclusionCreateNestedManyWithoutProductInput = {
    create?: XOR<InclusionCreateWithoutProductInput, InclusionUncheckedCreateWithoutProductInput> | InclusionCreateWithoutProductInput[] | InclusionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InclusionCreateOrConnectWithoutProductInput | InclusionCreateOrConnectWithoutProductInput[]
    createMany?: InclusionCreateManyProductInputEnvelope
    connect?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
  }

  export type ProductPhotoCreateNestedOneWithoutProductInput = {
    create?: XOR<ProductPhotoCreateWithoutProductInput, ProductPhotoUncheckedCreateWithoutProductInput>
    connectOrCreate?: ProductPhotoCreateOrConnectWithoutProductInput
    connect?: ProductPhotoWhereUniqueInput
  }

  export type ProductStateCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductStateCreateWithoutProductInput, ProductStateUncheckedCreateWithoutProductInput> | ProductStateCreateWithoutProductInput[] | ProductStateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutProductInput | ProductStateCreateOrConnectWithoutProductInput[]
    createMany?: ProductStateCreateManyProductInputEnvelope
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
  }

  export type ProductCityCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductCityCreateWithoutProductInput, ProductCityUncheckedCreateWithoutProductInput> | ProductCityCreateWithoutProductInput[] | ProductCityUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutProductInput | ProductCityCreateOrConnectWithoutProductInput[]
    createMany?: ProductCityCreateManyProductInputEnvelope
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
  }

  export type ProductTouristSpotCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductTouristSpotCreateWithoutProductInput, ProductTouristSpotUncheckedCreateWithoutProductInput> | ProductTouristSpotCreateWithoutProductInput[] | ProductTouristSpotUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutProductInput | ProductTouristSpotCreateOrConnectWithoutProductInput[]
    createMany?: ProductTouristSpotCreateManyProductInputEnvelope
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
  }

  export type WishlistItemCreateNestedManyWithoutProductInput = {
    create?: XOR<WishlistItemCreateWithoutProductInput, WishlistItemUncheckedCreateWithoutProductInput> | WishlistItemCreateWithoutProductInput[] | WishlistItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutProductInput | WishlistItemCreateOrConnectWithoutProductInput[]
    createMany?: WishlistItemCreateManyProductInputEnvelope
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
  }

  export type ItineraryDayUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ItineraryDayCreateWithoutProductInput, ItineraryDayUncheckedCreateWithoutProductInput> | ItineraryDayCreateWithoutProductInput[] | ItineraryDayUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ItineraryDayCreateOrConnectWithoutProductInput | ItineraryDayCreateOrConnectWithoutProductInput[]
    createMany?: ItineraryDayCreateManyProductInputEnvelope
    connect?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
  }

  export type DepartureDateUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<DepartureDateCreateWithoutProductInput, DepartureDateUncheckedCreateWithoutProductInput> | DepartureDateCreateWithoutProductInput[] | DepartureDateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: DepartureDateCreateOrConnectWithoutProductInput | DepartureDateCreateOrConnectWithoutProductInput[]
    createMany?: DepartureDateCreateManyProductInputEnvelope
    connect?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
  }

  export type InclusionUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<InclusionCreateWithoutProductInput, InclusionUncheckedCreateWithoutProductInput> | InclusionCreateWithoutProductInput[] | InclusionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InclusionCreateOrConnectWithoutProductInput | InclusionCreateOrConnectWithoutProductInput[]
    createMany?: InclusionCreateManyProductInputEnvelope
    connect?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
  }

  export type ProductPhotoUncheckedCreateNestedOneWithoutProductInput = {
    create?: XOR<ProductPhotoCreateWithoutProductInput, ProductPhotoUncheckedCreateWithoutProductInput>
    connectOrCreate?: ProductPhotoCreateOrConnectWithoutProductInput
    connect?: ProductPhotoWhereUniqueInput
  }

  export type ProductStateUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductStateCreateWithoutProductInput, ProductStateUncheckedCreateWithoutProductInput> | ProductStateCreateWithoutProductInput[] | ProductStateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutProductInput | ProductStateCreateOrConnectWithoutProductInput[]
    createMany?: ProductStateCreateManyProductInputEnvelope
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
  }

  export type ProductCityUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductCityCreateWithoutProductInput, ProductCityUncheckedCreateWithoutProductInput> | ProductCityCreateWithoutProductInput[] | ProductCityUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutProductInput | ProductCityCreateOrConnectWithoutProductInput[]
    createMany?: ProductCityCreateManyProductInputEnvelope
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
  }

  export type ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductTouristSpotCreateWithoutProductInput, ProductTouristSpotUncheckedCreateWithoutProductInput> | ProductTouristSpotCreateWithoutProductInput[] | ProductTouristSpotUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutProductInput | ProductTouristSpotCreateOrConnectWithoutProductInput[]
    createMany?: ProductTouristSpotCreateManyProductInputEnvelope
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
  }

  export type WishlistItemUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<WishlistItemCreateWithoutProductInput, WishlistItemUncheckedCreateWithoutProductInput> | WishlistItemCreateWithoutProductInput[] | WishlistItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutProductInput | WishlistItemCreateOrConnectWithoutProductInput[]
    createMany?: WishlistItemCreateManyProductInputEnvelope
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type ItineraryDayUpdateManyWithoutProductNestedInput = {
    create?: XOR<ItineraryDayCreateWithoutProductInput, ItineraryDayUncheckedCreateWithoutProductInput> | ItineraryDayCreateWithoutProductInput[] | ItineraryDayUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ItineraryDayCreateOrConnectWithoutProductInput | ItineraryDayCreateOrConnectWithoutProductInput[]
    upsert?: ItineraryDayUpsertWithWhereUniqueWithoutProductInput | ItineraryDayUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ItineraryDayCreateManyProductInputEnvelope
    set?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    disconnect?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    delete?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    connect?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    update?: ItineraryDayUpdateWithWhereUniqueWithoutProductInput | ItineraryDayUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ItineraryDayUpdateManyWithWhereWithoutProductInput | ItineraryDayUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ItineraryDayScalarWhereInput | ItineraryDayScalarWhereInput[]
  }

  export type DepartureDateUpdateManyWithoutProductNestedInput = {
    create?: XOR<DepartureDateCreateWithoutProductInput, DepartureDateUncheckedCreateWithoutProductInput> | DepartureDateCreateWithoutProductInput[] | DepartureDateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: DepartureDateCreateOrConnectWithoutProductInput | DepartureDateCreateOrConnectWithoutProductInput[]
    upsert?: DepartureDateUpsertWithWhereUniqueWithoutProductInput | DepartureDateUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: DepartureDateCreateManyProductInputEnvelope
    set?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    disconnect?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    delete?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    connect?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    update?: DepartureDateUpdateWithWhereUniqueWithoutProductInput | DepartureDateUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: DepartureDateUpdateManyWithWhereWithoutProductInput | DepartureDateUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: DepartureDateScalarWhereInput | DepartureDateScalarWhereInput[]
  }

  export type InclusionUpdateManyWithoutProductNestedInput = {
    create?: XOR<InclusionCreateWithoutProductInput, InclusionUncheckedCreateWithoutProductInput> | InclusionCreateWithoutProductInput[] | InclusionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InclusionCreateOrConnectWithoutProductInput | InclusionCreateOrConnectWithoutProductInput[]
    upsert?: InclusionUpsertWithWhereUniqueWithoutProductInput | InclusionUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: InclusionCreateManyProductInputEnvelope
    set?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    disconnect?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    delete?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    connect?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    update?: InclusionUpdateWithWhereUniqueWithoutProductInput | InclusionUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: InclusionUpdateManyWithWhereWithoutProductInput | InclusionUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: InclusionScalarWhereInput | InclusionScalarWhereInput[]
  }

  export type ProductPhotoUpdateOneWithoutProductNestedInput = {
    create?: XOR<ProductPhotoCreateWithoutProductInput, ProductPhotoUncheckedCreateWithoutProductInput>
    connectOrCreate?: ProductPhotoCreateOrConnectWithoutProductInput
    upsert?: ProductPhotoUpsertWithoutProductInput
    disconnect?: ProductPhotoWhereInput | boolean
    delete?: ProductPhotoWhereInput | boolean
    connect?: ProductPhotoWhereUniqueInput
    update?: XOR<XOR<ProductPhotoUpdateToOneWithWhereWithoutProductInput, ProductPhotoUpdateWithoutProductInput>, ProductPhotoUncheckedUpdateWithoutProductInput>
  }

  export type ProductStateUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductStateCreateWithoutProductInput, ProductStateUncheckedCreateWithoutProductInput> | ProductStateCreateWithoutProductInput[] | ProductStateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutProductInput | ProductStateCreateOrConnectWithoutProductInput[]
    upsert?: ProductStateUpsertWithWhereUniqueWithoutProductInput | ProductStateUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductStateCreateManyProductInputEnvelope
    set?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    disconnect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    delete?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    update?: ProductStateUpdateWithWhereUniqueWithoutProductInput | ProductStateUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductStateUpdateManyWithWhereWithoutProductInput | ProductStateUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductStateScalarWhereInput | ProductStateScalarWhereInput[]
  }

  export type ProductCityUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductCityCreateWithoutProductInput, ProductCityUncheckedCreateWithoutProductInput> | ProductCityCreateWithoutProductInput[] | ProductCityUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutProductInput | ProductCityCreateOrConnectWithoutProductInput[]
    upsert?: ProductCityUpsertWithWhereUniqueWithoutProductInput | ProductCityUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductCityCreateManyProductInputEnvelope
    set?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    disconnect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    delete?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    update?: ProductCityUpdateWithWhereUniqueWithoutProductInput | ProductCityUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductCityUpdateManyWithWhereWithoutProductInput | ProductCityUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductCityScalarWhereInput | ProductCityScalarWhereInput[]
  }

  export type ProductTouristSpotUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductTouristSpotCreateWithoutProductInput, ProductTouristSpotUncheckedCreateWithoutProductInput> | ProductTouristSpotCreateWithoutProductInput[] | ProductTouristSpotUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutProductInput | ProductTouristSpotCreateOrConnectWithoutProductInput[]
    upsert?: ProductTouristSpotUpsertWithWhereUniqueWithoutProductInput | ProductTouristSpotUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductTouristSpotCreateManyProductInputEnvelope
    set?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    disconnect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    delete?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    update?: ProductTouristSpotUpdateWithWhereUniqueWithoutProductInput | ProductTouristSpotUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductTouristSpotUpdateManyWithWhereWithoutProductInput | ProductTouristSpotUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductTouristSpotScalarWhereInput | ProductTouristSpotScalarWhereInput[]
  }

  export type WishlistItemUpdateManyWithoutProductNestedInput = {
    create?: XOR<WishlistItemCreateWithoutProductInput, WishlistItemUncheckedCreateWithoutProductInput> | WishlistItemCreateWithoutProductInput[] | WishlistItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutProductInput | WishlistItemCreateOrConnectWithoutProductInput[]
    upsert?: WishlistItemUpsertWithWhereUniqueWithoutProductInput | WishlistItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: WishlistItemCreateManyProductInputEnvelope
    set?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    disconnect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    delete?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    update?: WishlistItemUpdateWithWhereUniqueWithoutProductInput | WishlistItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: WishlistItemUpdateManyWithWhereWithoutProductInput | WishlistItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: WishlistItemScalarWhereInput | WishlistItemScalarWhereInput[]
  }

  export type ItineraryDayUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ItineraryDayCreateWithoutProductInput, ItineraryDayUncheckedCreateWithoutProductInput> | ItineraryDayCreateWithoutProductInput[] | ItineraryDayUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ItineraryDayCreateOrConnectWithoutProductInput | ItineraryDayCreateOrConnectWithoutProductInput[]
    upsert?: ItineraryDayUpsertWithWhereUniqueWithoutProductInput | ItineraryDayUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ItineraryDayCreateManyProductInputEnvelope
    set?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    disconnect?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    delete?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    connect?: ItineraryDayWhereUniqueInput | ItineraryDayWhereUniqueInput[]
    update?: ItineraryDayUpdateWithWhereUniqueWithoutProductInput | ItineraryDayUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ItineraryDayUpdateManyWithWhereWithoutProductInput | ItineraryDayUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ItineraryDayScalarWhereInput | ItineraryDayScalarWhereInput[]
  }

  export type DepartureDateUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<DepartureDateCreateWithoutProductInput, DepartureDateUncheckedCreateWithoutProductInput> | DepartureDateCreateWithoutProductInput[] | DepartureDateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: DepartureDateCreateOrConnectWithoutProductInput | DepartureDateCreateOrConnectWithoutProductInput[]
    upsert?: DepartureDateUpsertWithWhereUniqueWithoutProductInput | DepartureDateUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: DepartureDateCreateManyProductInputEnvelope
    set?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    disconnect?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    delete?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    connect?: DepartureDateWhereUniqueInput | DepartureDateWhereUniqueInput[]
    update?: DepartureDateUpdateWithWhereUniqueWithoutProductInput | DepartureDateUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: DepartureDateUpdateManyWithWhereWithoutProductInput | DepartureDateUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: DepartureDateScalarWhereInput | DepartureDateScalarWhereInput[]
  }

  export type InclusionUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<InclusionCreateWithoutProductInput, InclusionUncheckedCreateWithoutProductInput> | InclusionCreateWithoutProductInput[] | InclusionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: InclusionCreateOrConnectWithoutProductInput | InclusionCreateOrConnectWithoutProductInput[]
    upsert?: InclusionUpsertWithWhereUniqueWithoutProductInput | InclusionUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: InclusionCreateManyProductInputEnvelope
    set?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    disconnect?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    delete?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    connect?: InclusionWhereUniqueInput | InclusionWhereUniqueInput[]
    update?: InclusionUpdateWithWhereUniqueWithoutProductInput | InclusionUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: InclusionUpdateManyWithWhereWithoutProductInput | InclusionUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: InclusionScalarWhereInput | InclusionScalarWhereInput[]
  }

  export type ProductPhotoUncheckedUpdateOneWithoutProductNestedInput = {
    create?: XOR<ProductPhotoCreateWithoutProductInput, ProductPhotoUncheckedCreateWithoutProductInput>
    connectOrCreate?: ProductPhotoCreateOrConnectWithoutProductInput
    upsert?: ProductPhotoUpsertWithoutProductInput
    disconnect?: ProductPhotoWhereInput | boolean
    delete?: ProductPhotoWhereInput | boolean
    connect?: ProductPhotoWhereUniqueInput
    update?: XOR<XOR<ProductPhotoUpdateToOneWithWhereWithoutProductInput, ProductPhotoUpdateWithoutProductInput>, ProductPhotoUncheckedUpdateWithoutProductInput>
  }

  export type ProductStateUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductStateCreateWithoutProductInput, ProductStateUncheckedCreateWithoutProductInput> | ProductStateCreateWithoutProductInput[] | ProductStateUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutProductInput | ProductStateCreateOrConnectWithoutProductInput[]
    upsert?: ProductStateUpsertWithWhereUniqueWithoutProductInput | ProductStateUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductStateCreateManyProductInputEnvelope
    set?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    disconnect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    delete?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    update?: ProductStateUpdateWithWhereUniqueWithoutProductInput | ProductStateUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductStateUpdateManyWithWhereWithoutProductInput | ProductStateUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductStateScalarWhereInput | ProductStateScalarWhereInput[]
  }

  export type ProductCityUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductCityCreateWithoutProductInput, ProductCityUncheckedCreateWithoutProductInput> | ProductCityCreateWithoutProductInput[] | ProductCityUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutProductInput | ProductCityCreateOrConnectWithoutProductInput[]
    upsert?: ProductCityUpsertWithWhereUniqueWithoutProductInput | ProductCityUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductCityCreateManyProductInputEnvelope
    set?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    disconnect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    delete?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    update?: ProductCityUpdateWithWhereUniqueWithoutProductInput | ProductCityUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductCityUpdateManyWithWhereWithoutProductInput | ProductCityUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductCityScalarWhereInput | ProductCityScalarWhereInput[]
  }

  export type ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductTouristSpotCreateWithoutProductInput, ProductTouristSpotUncheckedCreateWithoutProductInput> | ProductTouristSpotCreateWithoutProductInput[] | ProductTouristSpotUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutProductInput | ProductTouristSpotCreateOrConnectWithoutProductInput[]
    upsert?: ProductTouristSpotUpsertWithWhereUniqueWithoutProductInput | ProductTouristSpotUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductTouristSpotCreateManyProductInputEnvelope
    set?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    disconnect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    delete?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    update?: ProductTouristSpotUpdateWithWhereUniqueWithoutProductInput | ProductTouristSpotUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductTouristSpotUpdateManyWithWhereWithoutProductInput | ProductTouristSpotUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductTouristSpotScalarWhereInput | ProductTouristSpotScalarWhereInput[]
  }

  export type WishlistItemUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<WishlistItemCreateWithoutProductInput, WishlistItemUncheckedCreateWithoutProductInput> | WishlistItemCreateWithoutProductInput[] | WishlistItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: WishlistItemCreateOrConnectWithoutProductInput | WishlistItemCreateOrConnectWithoutProductInput[]
    upsert?: WishlistItemUpsertWithWhereUniqueWithoutProductInput | WishlistItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: WishlistItemCreateManyProductInputEnvelope
    set?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    disconnect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    delete?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    connect?: WishlistItemWhereUniqueInput | WishlistItemWhereUniqueInput[]
    update?: WishlistItemUpdateWithWhereUniqueWithoutProductInput | WishlistItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: WishlistItemUpdateManyWithWhereWithoutProductInput | WishlistItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: WishlistItemScalarWhereInput | WishlistItemScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutWishlistInput = {
    create?: XOR<UserCreateWithoutWishlistInput, UserUncheckedCreateWithoutWishlistInput>
    connectOrCreate?: UserCreateOrConnectWithoutWishlistInput
    connect?: UserWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutWishlistedByInput = {
    create?: XOR<ProductCreateWithoutWishlistedByInput, ProductUncheckedCreateWithoutWishlistedByInput>
    connectOrCreate?: ProductCreateOrConnectWithoutWishlistedByInput
    connect?: ProductWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutWishlistNestedInput = {
    create?: XOR<UserCreateWithoutWishlistInput, UserUncheckedCreateWithoutWishlistInput>
    connectOrCreate?: UserCreateOrConnectWithoutWishlistInput
    upsert?: UserUpsertWithoutWishlistInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutWishlistInput, UserUpdateWithoutWishlistInput>, UserUncheckedUpdateWithoutWishlistInput>
  }

  export type ProductUpdateOneRequiredWithoutWishlistedByNestedInput = {
    create?: XOR<ProductCreateWithoutWishlistedByInput, ProductUncheckedCreateWithoutWishlistedByInput>
    connectOrCreate?: ProductCreateOrConnectWithoutWishlistedByInput
    upsert?: ProductUpsertWithoutWishlistedByInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutWishlistedByInput, ProductUpdateWithoutWishlistedByInput>, ProductUncheckedUpdateWithoutWishlistedByInput>
  }

  export type ProductCreateNestedOneWithoutGalleryInput = {
    create?: XOR<ProductCreateWithoutGalleryInput, ProductUncheckedCreateWithoutGalleryInput>
    connectOrCreate?: ProductCreateOrConnectWithoutGalleryInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutGalleryNestedInput = {
    create?: XOR<ProductCreateWithoutGalleryInput, ProductUncheckedCreateWithoutGalleryInput>
    connectOrCreate?: ProductCreateOrConnectWithoutGalleryInput
    upsert?: ProductUpsertWithoutGalleryInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutGalleryInput, ProductUpdateWithoutGalleryInput>, ProductUncheckedUpdateWithoutGalleryInput>
  }

  export type ProductCreateNestedOneWithoutItineraryDaysInput = {
    create?: XOR<ProductCreateWithoutItineraryDaysInput, ProductUncheckedCreateWithoutItineraryDaysInput>
    connectOrCreate?: ProductCreateOrConnectWithoutItineraryDaysInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutItineraryDaysNestedInput = {
    create?: XOR<ProductCreateWithoutItineraryDaysInput, ProductUncheckedCreateWithoutItineraryDaysInput>
    connectOrCreate?: ProductCreateOrConnectWithoutItineraryDaysInput
    upsert?: ProductUpsertWithoutItineraryDaysInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutItineraryDaysInput, ProductUpdateWithoutItineraryDaysInput>, ProductUncheckedUpdateWithoutItineraryDaysInput>
  }

  export type ProductCreateNestedOneWithoutDeparturesInput = {
    create?: XOR<ProductCreateWithoutDeparturesInput, ProductUncheckedCreateWithoutDeparturesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutDeparturesInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutDeparturesNestedInput = {
    create?: XOR<ProductCreateWithoutDeparturesInput, ProductUncheckedCreateWithoutDeparturesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutDeparturesInput
    upsert?: ProductUpsertWithoutDeparturesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutDeparturesInput, ProductUpdateWithoutDeparturesInput>, ProductUncheckedUpdateWithoutDeparturesInput>
  }

  export type ProductCreateNestedOneWithoutInclusionsInput = {
    create?: XOR<ProductCreateWithoutInclusionsInput, ProductUncheckedCreateWithoutInclusionsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutInclusionsInput
    connect?: ProductWhereUniqueInput
  }

  export type EnumInclusionTypeFieldUpdateOperationsInput = {
    set?: $Enums.InclusionType
  }

  export type ProductUpdateOneRequiredWithoutInclusionsNestedInput = {
    create?: XOR<ProductCreateWithoutInclusionsInput, ProductUncheckedCreateWithoutInclusionsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutInclusionsInput
    upsert?: ProductUpsertWithoutInclusionsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutInclusionsInput, ProductUpdateWithoutInclusionsInput>, ProductUncheckedUpdateWithoutInclusionsInput>
  }

  export type CityCreateNestedManyWithoutStateInput = {
    create?: XOR<CityCreateWithoutStateInput, CityUncheckedCreateWithoutStateInput> | CityCreateWithoutStateInput[] | CityUncheckedCreateWithoutStateInput[]
    connectOrCreate?: CityCreateOrConnectWithoutStateInput | CityCreateOrConnectWithoutStateInput[]
    createMany?: CityCreateManyStateInputEnvelope
    connect?: CityWhereUniqueInput | CityWhereUniqueInput[]
  }

  export type ProductStateCreateNestedManyWithoutStateInput = {
    create?: XOR<ProductStateCreateWithoutStateInput, ProductStateUncheckedCreateWithoutStateInput> | ProductStateCreateWithoutStateInput[] | ProductStateUncheckedCreateWithoutStateInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutStateInput | ProductStateCreateOrConnectWithoutStateInput[]
    createMany?: ProductStateCreateManyStateInputEnvelope
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
  }

  export type CityUncheckedCreateNestedManyWithoutStateInput = {
    create?: XOR<CityCreateWithoutStateInput, CityUncheckedCreateWithoutStateInput> | CityCreateWithoutStateInput[] | CityUncheckedCreateWithoutStateInput[]
    connectOrCreate?: CityCreateOrConnectWithoutStateInput | CityCreateOrConnectWithoutStateInput[]
    createMany?: CityCreateManyStateInputEnvelope
    connect?: CityWhereUniqueInput | CityWhereUniqueInput[]
  }

  export type ProductStateUncheckedCreateNestedManyWithoutStateInput = {
    create?: XOR<ProductStateCreateWithoutStateInput, ProductStateUncheckedCreateWithoutStateInput> | ProductStateCreateWithoutStateInput[] | ProductStateUncheckedCreateWithoutStateInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutStateInput | ProductStateCreateOrConnectWithoutStateInput[]
    createMany?: ProductStateCreateManyStateInputEnvelope
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
  }

  export type CityUpdateManyWithoutStateNestedInput = {
    create?: XOR<CityCreateWithoutStateInput, CityUncheckedCreateWithoutStateInput> | CityCreateWithoutStateInput[] | CityUncheckedCreateWithoutStateInput[]
    connectOrCreate?: CityCreateOrConnectWithoutStateInput | CityCreateOrConnectWithoutStateInput[]
    upsert?: CityUpsertWithWhereUniqueWithoutStateInput | CityUpsertWithWhereUniqueWithoutStateInput[]
    createMany?: CityCreateManyStateInputEnvelope
    set?: CityWhereUniqueInput | CityWhereUniqueInput[]
    disconnect?: CityWhereUniqueInput | CityWhereUniqueInput[]
    delete?: CityWhereUniqueInput | CityWhereUniqueInput[]
    connect?: CityWhereUniqueInput | CityWhereUniqueInput[]
    update?: CityUpdateWithWhereUniqueWithoutStateInput | CityUpdateWithWhereUniqueWithoutStateInput[]
    updateMany?: CityUpdateManyWithWhereWithoutStateInput | CityUpdateManyWithWhereWithoutStateInput[]
    deleteMany?: CityScalarWhereInput | CityScalarWhereInput[]
  }

  export type ProductStateUpdateManyWithoutStateNestedInput = {
    create?: XOR<ProductStateCreateWithoutStateInput, ProductStateUncheckedCreateWithoutStateInput> | ProductStateCreateWithoutStateInput[] | ProductStateUncheckedCreateWithoutStateInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutStateInput | ProductStateCreateOrConnectWithoutStateInput[]
    upsert?: ProductStateUpsertWithWhereUniqueWithoutStateInput | ProductStateUpsertWithWhereUniqueWithoutStateInput[]
    createMany?: ProductStateCreateManyStateInputEnvelope
    set?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    disconnect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    delete?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    update?: ProductStateUpdateWithWhereUniqueWithoutStateInput | ProductStateUpdateWithWhereUniqueWithoutStateInput[]
    updateMany?: ProductStateUpdateManyWithWhereWithoutStateInput | ProductStateUpdateManyWithWhereWithoutStateInput[]
    deleteMany?: ProductStateScalarWhereInput | ProductStateScalarWhereInput[]
  }

  export type CityUncheckedUpdateManyWithoutStateNestedInput = {
    create?: XOR<CityCreateWithoutStateInput, CityUncheckedCreateWithoutStateInput> | CityCreateWithoutStateInput[] | CityUncheckedCreateWithoutStateInput[]
    connectOrCreate?: CityCreateOrConnectWithoutStateInput | CityCreateOrConnectWithoutStateInput[]
    upsert?: CityUpsertWithWhereUniqueWithoutStateInput | CityUpsertWithWhereUniqueWithoutStateInput[]
    createMany?: CityCreateManyStateInputEnvelope
    set?: CityWhereUniqueInput | CityWhereUniqueInput[]
    disconnect?: CityWhereUniqueInput | CityWhereUniqueInput[]
    delete?: CityWhereUniqueInput | CityWhereUniqueInput[]
    connect?: CityWhereUniqueInput | CityWhereUniqueInput[]
    update?: CityUpdateWithWhereUniqueWithoutStateInput | CityUpdateWithWhereUniqueWithoutStateInput[]
    updateMany?: CityUpdateManyWithWhereWithoutStateInput | CityUpdateManyWithWhereWithoutStateInput[]
    deleteMany?: CityScalarWhereInput | CityScalarWhereInput[]
  }

  export type ProductStateUncheckedUpdateManyWithoutStateNestedInput = {
    create?: XOR<ProductStateCreateWithoutStateInput, ProductStateUncheckedCreateWithoutStateInput> | ProductStateCreateWithoutStateInput[] | ProductStateUncheckedCreateWithoutStateInput[]
    connectOrCreate?: ProductStateCreateOrConnectWithoutStateInput | ProductStateCreateOrConnectWithoutStateInput[]
    upsert?: ProductStateUpsertWithWhereUniqueWithoutStateInput | ProductStateUpsertWithWhereUniqueWithoutStateInput[]
    createMany?: ProductStateCreateManyStateInputEnvelope
    set?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    disconnect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    delete?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    connect?: ProductStateWhereUniqueInput | ProductStateWhereUniqueInput[]
    update?: ProductStateUpdateWithWhereUniqueWithoutStateInput | ProductStateUpdateWithWhereUniqueWithoutStateInput[]
    updateMany?: ProductStateUpdateManyWithWhereWithoutStateInput | ProductStateUpdateManyWithWhereWithoutStateInput[]
    deleteMany?: ProductStateScalarWhereInput | ProductStateScalarWhereInput[]
  }

  export type StateCreateNestedOneWithoutCitiesInput = {
    create?: XOR<StateCreateWithoutCitiesInput, StateUncheckedCreateWithoutCitiesInput>
    connectOrCreate?: StateCreateOrConnectWithoutCitiesInput
    connect?: StateWhereUniqueInput
  }

  export type TouristSpotCreateNestedManyWithoutCityInput = {
    create?: XOR<TouristSpotCreateWithoutCityInput, TouristSpotUncheckedCreateWithoutCityInput> | TouristSpotCreateWithoutCityInput[] | TouristSpotUncheckedCreateWithoutCityInput[]
    connectOrCreate?: TouristSpotCreateOrConnectWithoutCityInput | TouristSpotCreateOrConnectWithoutCityInput[]
    createMany?: TouristSpotCreateManyCityInputEnvelope
    connect?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
  }

  export type ProductCityCreateNestedManyWithoutCityInput = {
    create?: XOR<ProductCityCreateWithoutCityInput, ProductCityUncheckedCreateWithoutCityInput> | ProductCityCreateWithoutCityInput[] | ProductCityUncheckedCreateWithoutCityInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutCityInput | ProductCityCreateOrConnectWithoutCityInput[]
    createMany?: ProductCityCreateManyCityInputEnvelope
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
  }

  export type TouristSpotUncheckedCreateNestedManyWithoutCityInput = {
    create?: XOR<TouristSpotCreateWithoutCityInput, TouristSpotUncheckedCreateWithoutCityInput> | TouristSpotCreateWithoutCityInput[] | TouristSpotUncheckedCreateWithoutCityInput[]
    connectOrCreate?: TouristSpotCreateOrConnectWithoutCityInput | TouristSpotCreateOrConnectWithoutCityInput[]
    createMany?: TouristSpotCreateManyCityInputEnvelope
    connect?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
  }

  export type ProductCityUncheckedCreateNestedManyWithoutCityInput = {
    create?: XOR<ProductCityCreateWithoutCityInput, ProductCityUncheckedCreateWithoutCityInput> | ProductCityCreateWithoutCityInput[] | ProductCityUncheckedCreateWithoutCityInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutCityInput | ProductCityCreateOrConnectWithoutCityInput[]
    createMany?: ProductCityCreateManyCityInputEnvelope
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
  }

  export type StateUpdateOneRequiredWithoutCitiesNestedInput = {
    create?: XOR<StateCreateWithoutCitiesInput, StateUncheckedCreateWithoutCitiesInput>
    connectOrCreate?: StateCreateOrConnectWithoutCitiesInput
    upsert?: StateUpsertWithoutCitiesInput
    connect?: StateWhereUniqueInput
    update?: XOR<XOR<StateUpdateToOneWithWhereWithoutCitiesInput, StateUpdateWithoutCitiesInput>, StateUncheckedUpdateWithoutCitiesInput>
  }

  export type TouristSpotUpdateManyWithoutCityNestedInput = {
    create?: XOR<TouristSpotCreateWithoutCityInput, TouristSpotUncheckedCreateWithoutCityInput> | TouristSpotCreateWithoutCityInput[] | TouristSpotUncheckedCreateWithoutCityInput[]
    connectOrCreate?: TouristSpotCreateOrConnectWithoutCityInput | TouristSpotCreateOrConnectWithoutCityInput[]
    upsert?: TouristSpotUpsertWithWhereUniqueWithoutCityInput | TouristSpotUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: TouristSpotCreateManyCityInputEnvelope
    set?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    disconnect?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    delete?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    connect?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    update?: TouristSpotUpdateWithWhereUniqueWithoutCityInput | TouristSpotUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: TouristSpotUpdateManyWithWhereWithoutCityInput | TouristSpotUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: TouristSpotScalarWhereInput | TouristSpotScalarWhereInput[]
  }

  export type ProductCityUpdateManyWithoutCityNestedInput = {
    create?: XOR<ProductCityCreateWithoutCityInput, ProductCityUncheckedCreateWithoutCityInput> | ProductCityCreateWithoutCityInput[] | ProductCityUncheckedCreateWithoutCityInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutCityInput | ProductCityCreateOrConnectWithoutCityInput[]
    upsert?: ProductCityUpsertWithWhereUniqueWithoutCityInput | ProductCityUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: ProductCityCreateManyCityInputEnvelope
    set?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    disconnect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    delete?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    update?: ProductCityUpdateWithWhereUniqueWithoutCityInput | ProductCityUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: ProductCityUpdateManyWithWhereWithoutCityInput | ProductCityUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: ProductCityScalarWhereInput | ProductCityScalarWhereInput[]
  }

  export type TouristSpotUncheckedUpdateManyWithoutCityNestedInput = {
    create?: XOR<TouristSpotCreateWithoutCityInput, TouristSpotUncheckedCreateWithoutCityInput> | TouristSpotCreateWithoutCityInput[] | TouristSpotUncheckedCreateWithoutCityInput[]
    connectOrCreate?: TouristSpotCreateOrConnectWithoutCityInput | TouristSpotCreateOrConnectWithoutCityInput[]
    upsert?: TouristSpotUpsertWithWhereUniqueWithoutCityInput | TouristSpotUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: TouristSpotCreateManyCityInputEnvelope
    set?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    disconnect?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    delete?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    connect?: TouristSpotWhereUniqueInput | TouristSpotWhereUniqueInput[]
    update?: TouristSpotUpdateWithWhereUniqueWithoutCityInput | TouristSpotUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: TouristSpotUpdateManyWithWhereWithoutCityInput | TouristSpotUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: TouristSpotScalarWhereInput | TouristSpotScalarWhereInput[]
  }

  export type ProductCityUncheckedUpdateManyWithoutCityNestedInput = {
    create?: XOR<ProductCityCreateWithoutCityInput, ProductCityUncheckedCreateWithoutCityInput> | ProductCityCreateWithoutCityInput[] | ProductCityUncheckedCreateWithoutCityInput[]
    connectOrCreate?: ProductCityCreateOrConnectWithoutCityInput | ProductCityCreateOrConnectWithoutCityInput[]
    upsert?: ProductCityUpsertWithWhereUniqueWithoutCityInput | ProductCityUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: ProductCityCreateManyCityInputEnvelope
    set?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    disconnect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    delete?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    connect?: ProductCityWhereUniqueInput | ProductCityWhereUniqueInput[]
    update?: ProductCityUpdateWithWhereUniqueWithoutCityInput | ProductCityUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: ProductCityUpdateManyWithWhereWithoutCityInput | ProductCityUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: ProductCityScalarWhereInput | ProductCityScalarWhereInput[]
  }

  export type CityCreateNestedOneWithoutSpotsInput = {
    create?: XOR<CityCreateWithoutSpotsInput, CityUncheckedCreateWithoutSpotsInput>
    connectOrCreate?: CityCreateOrConnectWithoutSpotsInput
    connect?: CityWhereUniqueInput
  }

  export type ProductTouristSpotCreateNestedManyWithoutTouristSpotInput = {
    create?: XOR<ProductTouristSpotCreateWithoutTouristSpotInput, ProductTouristSpotUncheckedCreateWithoutTouristSpotInput> | ProductTouristSpotCreateWithoutTouristSpotInput[] | ProductTouristSpotUncheckedCreateWithoutTouristSpotInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutTouristSpotInput | ProductTouristSpotCreateOrConnectWithoutTouristSpotInput[]
    createMany?: ProductTouristSpotCreateManyTouristSpotInputEnvelope
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
  }

  export type ProductTouristSpotUncheckedCreateNestedManyWithoutTouristSpotInput = {
    create?: XOR<ProductTouristSpotCreateWithoutTouristSpotInput, ProductTouristSpotUncheckedCreateWithoutTouristSpotInput> | ProductTouristSpotCreateWithoutTouristSpotInput[] | ProductTouristSpotUncheckedCreateWithoutTouristSpotInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutTouristSpotInput | ProductTouristSpotCreateOrConnectWithoutTouristSpotInput[]
    createMany?: ProductTouristSpotCreateManyTouristSpotInputEnvelope
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
  }

  export type CityUpdateOneRequiredWithoutSpotsNestedInput = {
    create?: XOR<CityCreateWithoutSpotsInput, CityUncheckedCreateWithoutSpotsInput>
    connectOrCreate?: CityCreateOrConnectWithoutSpotsInput
    upsert?: CityUpsertWithoutSpotsInput
    connect?: CityWhereUniqueInput
    update?: XOR<XOR<CityUpdateToOneWithWhereWithoutSpotsInput, CityUpdateWithoutSpotsInput>, CityUncheckedUpdateWithoutSpotsInput>
  }

  export type ProductTouristSpotUpdateManyWithoutTouristSpotNestedInput = {
    create?: XOR<ProductTouristSpotCreateWithoutTouristSpotInput, ProductTouristSpotUncheckedCreateWithoutTouristSpotInput> | ProductTouristSpotCreateWithoutTouristSpotInput[] | ProductTouristSpotUncheckedCreateWithoutTouristSpotInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutTouristSpotInput | ProductTouristSpotCreateOrConnectWithoutTouristSpotInput[]
    upsert?: ProductTouristSpotUpsertWithWhereUniqueWithoutTouristSpotInput | ProductTouristSpotUpsertWithWhereUniqueWithoutTouristSpotInput[]
    createMany?: ProductTouristSpotCreateManyTouristSpotInputEnvelope
    set?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    disconnect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    delete?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    update?: ProductTouristSpotUpdateWithWhereUniqueWithoutTouristSpotInput | ProductTouristSpotUpdateWithWhereUniqueWithoutTouristSpotInput[]
    updateMany?: ProductTouristSpotUpdateManyWithWhereWithoutTouristSpotInput | ProductTouristSpotUpdateManyWithWhereWithoutTouristSpotInput[]
    deleteMany?: ProductTouristSpotScalarWhereInput | ProductTouristSpotScalarWhereInput[]
  }

  export type ProductTouristSpotUncheckedUpdateManyWithoutTouristSpotNestedInput = {
    create?: XOR<ProductTouristSpotCreateWithoutTouristSpotInput, ProductTouristSpotUncheckedCreateWithoutTouristSpotInput> | ProductTouristSpotCreateWithoutTouristSpotInput[] | ProductTouristSpotUncheckedCreateWithoutTouristSpotInput[]
    connectOrCreate?: ProductTouristSpotCreateOrConnectWithoutTouristSpotInput | ProductTouristSpotCreateOrConnectWithoutTouristSpotInput[]
    upsert?: ProductTouristSpotUpsertWithWhereUniqueWithoutTouristSpotInput | ProductTouristSpotUpsertWithWhereUniqueWithoutTouristSpotInput[]
    createMany?: ProductTouristSpotCreateManyTouristSpotInputEnvelope
    set?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    disconnect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    delete?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    connect?: ProductTouristSpotWhereUniqueInput | ProductTouristSpotWhereUniqueInput[]
    update?: ProductTouristSpotUpdateWithWhereUniqueWithoutTouristSpotInput | ProductTouristSpotUpdateWithWhereUniqueWithoutTouristSpotInput[]
    updateMany?: ProductTouristSpotUpdateManyWithWhereWithoutTouristSpotInput | ProductTouristSpotUpdateManyWithWhereWithoutTouristSpotInput[]
    deleteMany?: ProductTouristSpotScalarWhereInput | ProductTouristSpotScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutStatesInput = {
    create?: XOR<ProductCreateWithoutStatesInput, ProductUncheckedCreateWithoutStatesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutStatesInput
    connect?: ProductWhereUniqueInput
  }

  export type StateCreateNestedOneWithoutProductsInput = {
    create?: XOR<StateCreateWithoutProductsInput, StateUncheckedCreateWithoutProductsInput>
    connectOrCreate?: StateCreateOrConnectWithoutProductsInput
    connect?: StateWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutStatesNestedInput = {
    create?: XOR<ProductCreateWithoutStatesInput, ProductUncheckedCreateWithoutStatesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutStatesInput
    upsert?: ProductUpsertWithoutStatesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutStatesInput, ProductUpdateWithoutStatesInput>, ProductUncheckedUpdateWithoutStatesInput>
  }

  export type StateUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<StateCreateWithoutProductsInput, StateUncheckedCreateWithoutProductsInput>
    connectOrCreate?: StateCreateOrConnectWithoutProductsInput
    upsert?: StateUpsertWithoutProductsInput
    connect?: StateWhereUniqueInput
    update?: XOR<XOR<StateUpdateToOneWithWhereWithoutProductsInput, StateUpdateWithoutProductsInput>, StateUncheckedUpdateWithoutProductsInput>
  }

  export type ProductCreateNestedOneWithoutCitiesInput = {
    create?: XOR<ProductCreateWithoutCitiesInput, ProductUncheckedCreateWithoutCitiesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutCitiesInput
    connect?: ProductWhereUniqueInput
  }

  export type CityCreateNestedOneWithoutProductsInput = {
    create?: XOR<CityCreateWithoutProductsInput, CityUncheckedCreateWithoutProductsInput>
    connectOrCreate?: CityCreateOrConnectWithoutProductsInput
    connect?: CityWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutCitiesNestedInput = {
    create?: XOR<ProductCreateWithoutCitiesInput, ProductUncheckedCreateWithoutCitiesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutCitiesInput
    upsert?: ProductUpsertWithoutCitiesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutCitiesInput, ProductUpdateWithoutCitiesInput>, ProductUncheckedUpdateWithoutCitiesInput>
  }

  export type CityUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<CityCreateWithoutProductsInput, CityUncheckedCreateWithoutProductsInput>
    connectOrCreate?: CityCreateOrConnectWithoutProductsInput
    upsert?: CityUpsertWithoutProductsInput
    connect?: CityWhereUniqueInput
    update?: XOR<XOR<CityUpdateToOneWithWhereWithoutProductsInput, CityUpdateWithoutProductsInput>, CityUncheckedUpdateWithoutProductsInput>
  }

  export type ProductCreateNestedOneWithoutTouristSpotsInput = {
    create?: XOR<ProductCreateWithoutTouristSpotsInput, ProductUncheckedCreateWithoutTouristSpotsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutTouristSpotsInput
    connect?: ProductWhereUniqueInput
  }

  export type TouristSpotCreateNestedOneWithoutProductsInput = {
    create?: XOR<TouristSpotCreateWithoutProductsInput, TouristSpotUncheckedCreateWithoutProductsInput>
    connectOrCreate?: TouristSpotCreateOrConnectWithoutProductsInput
    connect?: TouristSpotWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutTouristSpotsNestedInput = {
    create?: XOR<ProductCreateWithoutTouristSpotsInput, ProductUncheckedCreateWithoutTouristSpotsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutTouristSpotsInput
    upsert?: ProductUpsertWithoutTouristSpotsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutTouristSpotsInput, ProductUpdateWithoutTouristSpotsInput>, ProductUncheckedUpdateWithoutTouristSpotsInput>
  }

  export type TouristSpotUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<TouristSpotCreateWithoutProductsInput, TouristSpotUncheckedCreateWithoutProductsInput>
    connectOrCreate?: TouristSpotCreateOrConnectWithoutProductsInput
    upsert?: TouristSpotUpsertWithoutProductsInput
    connect?: TouristSpotWhereUniqueInput
    update?: XOR<XOR<TouristSpotUpdateToOneWithWhereWithoutProductsInput, TouristSpotUpdateWithoutProductsInput>, TouristSpotUncheckedUpdateWithoutProductsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumInclusionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InclusionType | EnumInclusionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInclusionTypeFilter<$PrismaModel> | $Enums.InclusionType
  }

  export type NestedEnumInclusionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InclusionType | EnumInclusionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InclusionType[] | ListEnumInclusionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInclusionTypeWithAggregatesFilter<$PrismaModel> | $Enums.InclusionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInclusionTypeFilter<$PrismaModel>
    _max?: NestedEnumInclusionTypeFilter<$PrismaModel>
  }

  export type WishlistItemCreateWithoutUserInput = {
    createdAt?: Date | string
    product: ProductCreateNestedOneWithoutWishlistedByInput
  }

  export type WishlistItemUncheckedCreateWithoutUserInput = {
    productId: string
    createdAt?: Date | string
  }

  export type WishlistItemCreateOrConnectWithoutUserInput = {
    where: WishlistItemWhereUniqueInput
    create: XOR<WishlistItemCreateWithoutUserInput, WishlistItemUncheckedCreateWithoutUserInput>
  }

  export type WishlistItemCreateManyUserInputEnvelope = {
    data: WishlistItemCreateManyUserInput | WishlistItemCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type WishlistItemUpsertWithWhereUniqueWithoutUserInput = {
    where: WishlistItemWhereUniqueInput
    update: XOR<WishlistItemUpdateWithoutUserInput, WishlistItemUncheckedUpdateWithoutUserInput>
    create: XOR<WishlistItemCreateWithoutUserInput, WishlistItemUncheckedCreateWithoutUserInput>
  }

  export type WishlistItemUpdateWithWhereUniqueWithoutUserInput = {
    where: WishlistItemWhereUniqueInput
    data: XOR<WishlistItemUpdateWithoutUserInput, WishlistItemUncheckedUpdateWithoutUserInput>
  }

  export type WishlistItemUpdateManyWithWhereWithoutUserInput = {
    where: WishlistItemScalarWhereInput
    data: XOR<WishlistItemUpdateManyMutationInput, WishlistItemUncheckedUpdateManyWithoutUserInput>
  }

  export type WishlistItemScalarWhereInput = {
    AND?: WishlistItemScalarWhereInput | WishlistItemScalarWhereInput[]
    OR?: WishlistItemScalarWhereInput[]
    NOT?: WishlistItemScalarWhereInput | WishlistItemScalarWhereInput[]
    userId?: StringFilter<"WishlistItem"> | string
    productId?: StringFilter<"WishlistItem"> | string
    createdAt?: DateTimeFilter<"WishlistItem"> | Date | string
  }

  export type ItineraryDayCreateWithoutProductInput = {
    id?: string
    dayNumber: number
    image?: string | null
    description: string
  }

  export type ItineraryDayUncheckedCreateWithoutProductInput = {
    id?: string
    dayNumber: number
    image?: string | null
    description: string
  }

  export type ItineraryDayCreateOrConnectWithoutProductInput = {
    where: ItineraryDayWhereUniqueInput
    create: XOR<ItineraryDayCreateWithoutProductInput, ItineraryDayUncheckedCreateWithoutProductInput>
  }

  export type ItineraryDayCreateManyProductInputEnvelope = {
    data: ItineraryDayCreateManyProductInput | ItineraryDayCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type DepartureDateCreateWithoutProductInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    totalSeats?: number
    availableSeats?: number
  }

  export type DepartureDateUncheckedCreateWithoutProductInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    totalSeats?: number
    availableSeats?: number
  }

  export type DepartureDateCreateOrConnectWithoutProductInput = {
    where: DepartureDateWhereUniqueInput
    create: XOR<DepartureDateCreateWithoutProductInput, DepartureDateUncheckedCreateWithoutProductInput>
  }

  export type DepartureDateCreateManyProductInputEnvelope = {
    data: DepartureDateCreateManyProductInput | DepartureDateCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type InclusionCreateWithoutProductInput = {
    id?: string
    category: $Enums.InclusionType
    title: string
    description: string
  }

  export type InclusionUncheckedCreateWithoutProductInput = {
    id?: string
    category: $Enums.InclusionType
    title: string
    description: string
  }

  export type InclusionCreateOrConnectWithoutProductInput = {
    where: InclusionWhereUniqueInput
    create: XOR<InclusionCreateWithoutProductInput, InclusionUncheckedCreateWithoutProductInput>
  }

  export type InclusionCreateManyProductInputEnvelope = {
    data: InclusionCreateManyProductInput | InclusionCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductPhotoCreateWithoutProductInput = {
    id?: string
    photo1: string
    photo2: string
    photo3: string
    photo4?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductPhotoUncheckedCreateWithoutProductInput = {
    id?: string
    photo1: string
    photo2: string
    photo3: string
    photo4?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductPhotoCreateOrConnectWithoutProductInput = {
    where: ProductPhotoWhereUniqueInput
    create: XOR<ProductPhotoCreateWithoutProductInput, ProductPhotoUncheckedCreateWithoutProductInput>
  }

  export type ProductStateCreateWithoutProductInput = {
    order?: number
    isPrimary?: boolean
    state: StateCreateNestedOneWithoutProductsInput
  }

  export type ProductStateUncheckedCreateWithoutProductInput = {
    stateId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductStateCreateOrConnectWithoutProductInput = {
    where: ProductStateWhereUniqueInput
    create: XOR<ProductStateCreateWithoutProductInput, ProductStateUncheckedCreateWithoutProductInput>
  }

  export type ProductStateCreateManyProductInputEnvelope = {
    data: ProductStateCreateManyProductInput | ProductStateCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductCityCreateWithoutProductInput = {
    order?: number
    isPrimary?: boolean
    city: CityCreateNestedOneWithoutProductsInput
  }

  export type ProductCityUncheckedCreateWithoutProductInput = {
    cityId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductCityCreateOrConnectWithoutProductInput = {
    where: ProductCityWhereUniqueInput
    create: XOR<ProductCityCreateWithoutProductInput, ProductCityUncheckedCreateWithoutProductInput>
  }

  export type ProductCityCreateManyProductInputEnvelope = {
    data: ProductCityCreateManyProductInput | ProductCityCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductTouristSpotCreateWithoutProductInput = {
    order?: number
    touristSpot: TouristSpotCreateNestedOneWithoutProductsInput
  }

  export type ProductTouristSpotUncheckedCreateWithoutProductInput = {
    touristSpotId: string
    order?: number
  }

  export type ProductTouristSpotCreateOrConnectWithoutProductInput = {
    where: ProductTouristSpotWhereUniqueInput
    create: XOR<ProductTouristSpotCreateWithoutProductInput, ProductTouristSpotUncheckedCreateWithoutProductInput>
  }

  export type ProductTouristSpotCreateManyProductInputEnvelope = {
    data: ProductTouristSpotCreateManyProductInput | ProductTouristSpotCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type WishlistItemCreateWithoutProductInput = {
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutWishlistInput
  }

  export type WishlistItemUncheckedCreateWithoutProductInput = {
    userId: string
    createdAt?: Date | string
  }

  export type WishlistItemCreateOrConnectWithoutProductInput = {
    where: WishlistItemWhereUniqueInput
    create: XOR<WishlistItemCreateWithoutProductInput, WishlistItemUncheckedCreateWithoutProductInput>
  }

  export type WishlistItemCreateManyProductInputEnvelope = {
    data: WishlistItemCreateManyProductInput | WishlistItemCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ItineraryDayUpsertWithWhereUniqueWithoutProductInput = {
    where: ItineraryDayWhereUniqueInput
    update: XOR<ItineraryDayUpdateWithoutProductInput, ItineraryDayUncheckedUpdateWithoutProductInput>
    create: XOR<ItineraryDayCreateWithoutProductInput, ItineraryDayUncheckedCreateWithoutProductInput>
  }

  export type ItineraryDayUpdateWithWhereUniqueWithoutProductInput = {
    where: ItineraryDayWhereUniqueInput
    data: XOR<ItineraryDayUpdateWithoutProductInput, ItineraryDayUncheckedUpdateWithoutProductInput>
  }

  export type ItineraryDayUpdateManyWithWhereWithoutProductInput = {
    where: ItineraryDayScalarWhereInput
    data: XOR<ItineraryDayUpdateManyMutationInput, ItineraryDayUncheckedUpdateManyWithoutProductInput>
  }

  export type ItineraryDayScalarWhereInput = {
    AND?: ItineraryDayScalarWhereInput | ItineraryDayScalarWhereInput[]
    OR?: ItineraryDayScalarWhereInput[]
    NOT?: ItineraryDayScalarWhereInput | ItineraryDayScalarWhereInput[]
    id?: StringFilter<"ItineraryDay"> | string
    dayNumber?: IntFilter<"ItineraryDay"> | number
    image?: StringNullableFilter<"ItineraryDay"> | string | null
    description?: StringFilter<"ItineraryDay"> | string
    productId?: StringFilter<"ItineraryDay"> | string
  }

  export type DepartureDateUpsertWithWhereUniqueWithoutProductInput = {
    where: DepartureDateWhereUniqueInput
    update: XOR<DepartureDateUpdateWithoutProductInput, DepartureDateUncheckedUpdateWithoutProductInput>
    create: XOR<DepartureDateCreateWithoutProductInput, DepartureDateUncheckedCreateWithoutProductInput>
  }

  export type DepartureDateUpdateWithWhereUniqueWithoutProductInput = {
    where: DepartureDateWhereUniqueInput
    data: XOR<DepartureDateUpdateWithoutProductInput, DepartureDateUncheckedUpdateWithoutProductInput>
  }

  export type DepartureDateUpdateManyWithWhereWithoutProductInput = {
    where: DepartureDateScalarWhereInput
    data: XOR<DepartureDateUpdateManyMutationInput, DepartureDateUncheckedUpdateManyWithoutProductInput>
  }

  export type DepartureDateScalarWhereInput = {
    AND?: DepartureDateScalarWhereInput | DepartureDateScalarWhereInput[]
    OR?: DepartureDateScalarWhereInput[]
    NOT?: DepartureDateScalarWhereInput | DepartureDateScalarWhereInput[]
    id?: StringFilter<"DepartureDate"> | string
    startDate?: DateTimeFilter<"DepartureDate"> | Date | string
    endDate?: DateTimeFilter<"DepartureDate"> | Date | string
    totalSeats?: IntFilter<"DepartureDate"> | number
    availableSeats?: IntFilter<"DepartureDate"> | number
    productId?: StringFilter<"DepartureDate"> | string
  }

  export type InclusionUpsertWithWhereUniqueWithoutProductInput = {
    where: InclusionWhereUniqueInput
    update: XOR<InclusionUpdateWithoutProductInput, InclusionUncheckedUpdateWithoutProductInput>
    create: XOR<InclusionCreateWithoutProductInput, InclusionUncheckedCreateWithoutProductInput>
  }

  export type InclusionUpdateWithWhereUniqueWithoutProductInput = {
    where: InclusionWhereUniqueInput
    data: XOR<InclusionUpdateWithoutProductInput, InclusionUncheckedUpdateWithoutProductInput>
  }

  export type InclusionUpdateManyWithWhereWithoutProductInput = {
    where: InclusionScalarWhereInput
    data: XOR<InclusionUpdateManyMutationInput, InclusionUncheckedUpdateManyWithoutProductInput>
  }

  export type InclusionScalarWhereInput = {
    AND?: InclusionScalarWhereInput | InclusionScalarWhereInput[]
    OR?: InclusionScalarWhereInput[]
    NOT?: InclusionScalarWhereInput | InclusionScalarWhereInput[]
    id?: StringFilter<"Inclusion"> | string
    category?: EnumInclusionTypeFilter<"Inclusion"> | $Enums.InclusionType
    title?: StringFilter<"Inclusion"> | string
    description?: StringFilter<"Inclusion"> | string
    productId?: StringFilter<"Inclusion"> | string
  }

  export type ProductPhotoUpsertWithoutProductInput = {
    update: XOR<ProductPhotoUpdateWithoutProductInput, ProductPhotoUncheckedUpdateWithoutProductInput>
    create: XOR<ProductPhotoCreateWithoutProductInput, ProductPhotoUncheckedCreateWithoutProductInput>
    where?: ProductPhotoWhereInput
  }

  export type ProductPhotoUpdateToOneWithWhereWithoutProductInput = {
    where?: ProductPhotoWhereInput
    data: XOR<ProductPhotoUpdateWithoutProductInput, ProductPhotoUncheckedUpdateWithoutProductInput>
  }

  export type ProductPhotoUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    photo1?: StringFieldUpdateOperationsInput | string
    photo2?: StringFieldUpdateOperationsInput | string
    photo3?: StringFieldUpdateOperationsInput | string
    photo4?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductPhotoUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    photo1?: StringFieldUpdateOperationsInput | string
    photo2?: StringFieldUpdateOperationsInput | string
    photo3?: StringFieldUpdateOperationsInput | string
    photo4?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductStateUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductStateWhereUniqueInput
    update: XOR<ProductStateUpdateWithoutProductInput, ProductStateUncheckedUpdateWithoutProductInput>
    create: XOR<ProductStateCreateWithoutProductInput, ProductStateUncheckedCreateWithoutProductInput>
  }

  export type ProductStateUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductStateWhereUniqueInput
    data: XOR<ProductStateUpdateWithoutProductInput, ProductStateUncheckedUpdateWithoutProductInput>
  }

  export type ProductStateUpdateManyWithWhereWithoutProductInput = {
    where: ProductStateScalarWhereInput
    data: XOR<ProductStateUpdateManyMutationInput, ProductStateUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductStateScalarWhereInput = {
    AND?: ProductStateScalarWhereInput | ProductStateScalarWhereInput[]
    OR?: ProductStateScalarWhereInput[]
    NOT?: ProductStateScalarWhereInput | ProductStateScalarWhereInput[]
    productId?: StringFilter<"ProductState"> | string
    stateId?: StringFilter<"ProductState"> | string
    order?: IntFilter<"ProductState"> | number
    isPrimary?: BoolFilter<"ProductState"> | boolean
  }

  export type ProductCityUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductCityWhereUniqueInput
    update: XOR<ProductCityUpdateWithoutProductInput, ProductCityUncheckedUpdateWithoutProductInput>
    create: XOR<ProductCityCreateWithoutProductInput, ProductCityUncheckedCreateWithoutProductInput>
  }

  export type ProductCityUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductCityWhereUniqueInput
    data: XOR<ProductCityUpdateWithoutProductInput, ProductCityUncheckedUpdateWithoutProductInput>
  }

  export type ProductCityUpdateManyWithWhereWithoutProductInput = {
    where: ProductCityScalarWhereInput
    data: XOR<ProductCityUpdateManyMutationInput, ProductCityUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductCityScalarWhereInput = {
    AND?: ProductCityScalarWhereInput | ProductCityScalarWhereInput[]
    OR?: ProductCityScalarWhereInput[]
    NOT?: ProductCityScalarWhereInput | ProductCityScalarWhereInput[]
    productId?: StringFilter<"ProductCity"> | string
    cityId?: StringFilter<"ProductCity"> | string
    order?: IntFilter<"ProductCity"> | number
    isPrimary?: BoolFilter<"ProductCity"> | boolean
  }

  export type ProductTouristSpotUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductTouristSpotWhereUniqueInput
    update: XOR<ProductTouristSpotUpdateWithoutProductInput, ProductTouristSpotUncheckedUpdateWithoutProductInput>
    create: XOR<ProductTouristSpotCreateWithoutProductInput, ProductTouristSpotUncheckedCreateWithoutProductInput>
  }

  export type ProductTouristSpotUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductTouristSpotWhereUniqueInput
    data: XOR<ProductTouristSpotUpdateWithoutProductInput, ProductTouristSpotUncheckedUpdateWithoutProductInput>
  }

  export type ProductTouristSpotUpdateManyWithWhereWithoutProductInput = {
    where: ProductTouristSpotScalarWhereInput
    data: XOR<ProductTouristSpotUpdateManyMutationInput, ProductTouristSpotUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductTouristSpotScalarWhereInput = {
    AND?: ProductTouristSpotScalarWhereInput | ProductTouristSpotScalarWhereInput[]
    OR?: ProductTouristSpotScalarWhereInput[]
    NOT?: ProductTouristSpotScalarWhereInput | ProductTouristSpotScalarWhereInput[]
    productId?: StringFilter<"ProductTouristSpot"> | string
    touristSpotId?: StringFilter<"ProductTouristSpot"> | string
    order?: IntFilter<"ProductTouristSpot"> | number
  }

  export type WishlistItemUpsertWithWhereUniqueWithoutProductInput = {
    where: WishlistItemWhereUniqueInput
    update: XOR<WishlistItemUpdateWithoutProductInput, WishlistItemUncheckedUpdateWithoutProductInput>
    create: XOR<WishlistItemCreateWithoutProductInput, WishlistItemUncheckedCreateWithoutProductInput>
  }

  export type WishlistItemUpdateWithWhereUniqueWithoutProductInput = {
    where: WishlistItemWhereUniqueInput
    data: XOR<WishlistItemUpdateWithoutProductInput, WishlistItemUncheckedUpdateWithoutProductInput>
  }

  export type WishlistItemUpdateManyWithWhereWithoutProductInput = {
    where: WishlistItemScalarWhereInput
    data: XOR<WishlistItemUpdateManyMutationInput, WishlistItemUncheckedUpdateManyWithoutProductInput>
  }

  export type UserCreateWithoutWishlistInput = {
    id?: string
    email: string
    firstName?: string | null
    lastName?: string | null
    password?: string | null
    googleId?: string | null
    avatar?: string | null
    is_verified?: boolean
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateWithoutWishlistInput = {
    id?: string
    email: string
    firstName?: string | null
    lastName?: string | null
    password?: string | null
    googleId?: string | null
    avatar?: string | null
    is_verified?: boolean
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateOrConnectWithoutWishlistInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutWishlistInput, UserUncheckedCreateWithoutWishlistInput>
  }

  export type ProductCreateWithoutWishlistedByInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutWishlistedByInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutWishlistedByInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutWishlistedByInput, ProductUncheckedCreateWithoutWishlistedByInput>
  }

  export type UserUpsertWithoutWishlistInput = {
    update: XOR<UserUpdateWithoutWishlistInput, UserUncheckedUpdateWithoutWishlistInput>
    create: XOR<UserCreateWithoutWishlistInput, UserUncheckedCreateWithoutWishlistInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutWishlistInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutWishlistInput, UserUncheckedUpdateWithoutWishlistInput>
  }

  export type UserUpdateWithoutWishlistInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutWishlistInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    is_verified?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUpsertWithoutWishlistedByInput = {
    update: XOR<ProductUpdateWithoutWishlistedByInput, ProductUncheckedUpdateWithoutWishlistedByInput>
    create: XOR<ProductCreateWithoutWishlistedByInput, ProductUncheckedCreateWithoutWishlistedByInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutWishlistedByInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutWishlistedByInput, ProductUncheckedUpdateWithoutWishlistedByInput>
  }

  export type ProductUpdateWithoutWishlistedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutWishlistedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutGalleryInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutGalleryInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutGalleryInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutGalleryInput, ProductUncheckedCreateWithoutGalleryInput>
  }

  export type ProductUpsertWithoutGalleryInput = {
    update: XOR<ProductUpdateWithoutGalleryInput, ProductUncheckedUpdateWithoutGalleryInput>
    create: XOR<ProductCreateWithoutGalleryInput, ProductUncheckedCreateWithoutGalleryInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutGalleryInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutGalleryInput, ProductUncheckedUpdateWithoutGalleryInput>
  }

  export type ProductUpdateWithoutGalleryInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutGalleryInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutItineraryDaysInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutItineraryDaysInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutItineraryDaysInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutItineraryDaysInput, ProductUncheckedCreateWithoutItineraryDaysInput>
  }

  export type ProductUpsertWithoutItineraryDaysInput = {
    update: XOR<ProductUpdateWithoutItineraryDaysInput, ProductUncheckedUpdateWithoutItineraryDaysInput>
    create: XOR<ProductCreateWithoutItineraryDaysInput, ProductUncheckedCreateWithoutItineraryDaysInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutItineraryDaysInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutItineraryDaysInput, ProductUncheckedUpdateWithoutItineraryDaysInput>
  }

  export type ProductUpdateWithoutItineraryDaysInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutItineraryDaysInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutDeparturesInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutDeparturesInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutDeparturesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutDeparturesInput, ProductUncheckedCreateWithoutDeparturesInput>
  }

  export type ProductUpsertWithoutDeparturesInput = {
    update: XOR<ProductUpdateWithoutDeparturesInput, ProductUncheckedUpdateWithoutDeparturesInput>
    create: XOR<ProductCreateWithoutDeparturesInput, ProductUncheckedCreateWithoutDeparturesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutDeparturesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutDeparturesInput, ProductUncheckedUpdateWithoutDeparturesInput>
  }

  export type ProductUpdateWithoutDeparturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutDeparturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutInclusionsInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutInclusionsInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutInclusionsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutInclusionsInput, ProductUncheckedCreateWithoutInclusionsInput>
  }

  export type ProductUpsertWithoutInclusionsInput = {
    update: XOR<ProductUpdateWithoutInclusionsInput, ProductUncheckedUpdateWithoutInclusionsInput>
    create: XOR<ProductCreateWithoutInclusionsInput, ProductUncheckedCreateWithoutInclusionsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutInclusionsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutInclusionsInput, ProductUncheckedUpdateWithoutInclusionsInput>
  }

  export type ProductUpdateWithoutInclusionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutInclusionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type CityCreateWithoutStateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    spots?: TouristSpotCreateNestedManyWithoutCityInput
    products?: ProductCityCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutStateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    spots?: TouristSpotUncheckedCreateNestedManyWithoutCityInput
    products?: ProductCityUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutStateInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutStateInput, CityUncheckedCreateWithoutStateInput>
  }

  export type CityCreateManyStateInputEnvelope = {
    data: CityCreateManyStateInput | CityCreateManyStateInput[]
    skipDuplicates?: boolean
  }

  export type ProductStateCreateWithoutStateInput = {
    order?: number
    isPrimary?: boolean
    product: ProductCreateNestedOneWithoutStatesInput
  }

  export type ProductStateUncheckedCreateWithoutStateInput = {
    productId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductStateCreateOrConnectWithoutStateInput = {
    where: ProductStateWhereUniqueInput
    create: XOR<ProductStateCreateWithoutStateInput, ProductStateUncheckedCreateWithoutStateInput>
  }

  export type ProductStateCreateManyStateInputEnvelope = {
    data: ProductStateCreateManyStateInput | ProductStateCreateManyStateInput[]
    skipDuplicates?: boolean
  }

  export type CityUpsertWithWhereUniqueWithoutStateInput = {
    where: CityWhereUniqueInput
    update: XOR<CityUpdateWithoutStateInput, CityUncheckedUpdateWithoutStateInput>
    create: XOR<CityCreateWithoutStateInput, CityUncheckedCreateWithoutStateInput>
  }

  export type CityUpdateWithWhereUniqueWithoutStateInput = {
    where: CityWhereUniqueInput
    data: XOR<CityUpdateWithoutStateInput, CityUncheckedUpdateWithoutStateInput>
  }

  export type CityUpdateManyWithWhereWithoutStateInput = {
    where: CityScalarWhereInput
    data: XOR<CityUpdateManyMutationInput, CityUncheckedUpdateManyWithoutStateInput>
  }

  export type CityScalarWhereInput = {
    AND?: CityScalarWhereInput | CityScalarWhereInput[]
    OR?: CityScalarWhereInput[]
    NOT?: CityScalarWhereInput | CityScalarWhereInput[]
    id?: StringFilter<"City"> | string
    name?: StringFilter<"City"> | string
    slug?: StringFilter<"City"> | string
    stateId?: StringFilter<"City"> | string
    image?: StringNullableFilter<"City"> | string | null
    description?: StringNullableFilter<"City"> | string | null
    createdAt?: DateTimeFilter<"City"> | Date | string
    updatedAt?: DateTimeFilter<"City"> | Date | string
  }

  export type ProductStateUpsertWithWhereUniqueWithoutStateInput = {
    where: ProductStateWhereUniqueInput
    update: XOR<ProductStateUpdateWithoutStateInput, ProductStateUncheckedUpdateWithoutStateInput>
    create: XOR<ProductStateCreateWithoutStateInput, ProductStateUncheckedCreateWithoutStateInput>
  }

  export type ProductStateUpdateWithWhereUniqueWithoutStateInput = {
    where: ProductStateWhereUniqueInput
    data: XOR<ProductStateUpdateWithoutStateInput, ProductStateUncheckedUpdateWithoutStateInput>
  }

  export type ProductStateUpdateManyWithWhereWithoutStateInput = {
    where: ProductStateScalarWhereInput
    data: XOR<ProductStateUpdateManyMutationInput, ProductStateUncheckedUpdateManyWithoutStateInput>
  }

  export type StateCreateWithoutCitiesInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ProductStateCreateNestedManyWithoutStateInput
  }

  export type StateUncheckedCreateWithoutCitiesInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ProductStateUncheckedCreateNestedManyWithoutStateInput
  }

  export type StateCreateOrConnectWithoutCitiesInput = {
    where: StateWhereUniqueInput
    create: XOR<StateCreateWithoutCitiesInput, StateUncheckedCreateWithoutCitiesInput>
  }

  export type TouristSpotCreateWithoutCityInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ProductTouristSpotCreateNestedManyWithoutTouristSpotInput
  }

  export type TouristSpotUncheckedCreateWithoutCityInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ProductTouristSpotUncheckedCreateNestedManyWithoutTouristSpotInput
  }

  export type TouristSpotCreateOrConnectWithoutCityInput = {
    where: TouristSpotWhereUniqueInput
    create: XOR<TouristSpotCreateWithoutCityInput, TouristSpotUncheckedCreateWithoutCityInput>
  }

  export type TouristSpotCreateManyCityInputEnvelope = {
    data: TouristSpotCreateManyCityInput | TouristSpotCreateManyCityInput[]
    skipDuplicates?: boolean
  }

  export type ProductCityCreateWithoutCityInput = {
    order?: number
    isPrimary?: boolean
    product: ProductCreateNestedOneWithoutCitiesInput
  }

  export type ProductCityUncheckedCreateWithoutCityInput = {
    productId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductCityCreateOrConnectWithoutCityInput = {
    where: ProductCityWhereUniqueInput
    create: XOR<ProductCityCreateWithoutCityInput, ProductCityUncheckedCreateWithoutCityInput>
  }

  export type ProductCityCreateManyCityInputEnvelope = {
    data: ProductCityCreateManyCityInput | ProductCityCreateManyCityInput[]
    skipDuplicates?: boolean
  }

  export type StateUpsertWithoutCitiesInput = {
    update: XOR<StateUpdateWithoutCitiesInput, StateUncheckedUpdateWithoutCitiesInput>
    create: XOR<StateCreateWithoutCitiesInput, StateUncheckedCreateWithoutCitiesInput>
    where?: StateWhereInput
  }

  export type StateUpdateToOneWithWhereWithoutCitiesInput = {
    where?: StateWhereInput
    data: XOR<StateUpdateWithoutCitiesInput, StateUncheckedUpdateWithoutCitiesInput>
  }

  export type StateUpdateWithoutCitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ProductStateUpdateManyWithoutStateNestedInput
  }

  export type StateUncheckedUpdateWithoutCitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ProductStateUncheckedUpdateManyWithoutStateNestedInput
  }

  export type TouristSpotUpsertWithWhereUniqueWithoutCityInput = {
    where: TouristSpotWhereUniqueInput
    update: XOR<TouristSpotUpdateWithoutCityInput, TouristSpotUncheckedUpdateWithoutCityInput>
    create: XOR<TouristSpotCreateWithoutCityInput, TouristSpotUncheckedCreateWithoutCityInput>
  }

  export type TouristSpotUpdateWithWhereUniqueWithoutCityInput = {
    where: TouristSpotWhereUniqueInput
    data: XOR<TouristSpotUpdateWithoutCityInput, TouristSpotUncheckedUpdateWithoutCityInput>
  }

  export type TouristSpotUpdateManyWithWhereWithoutCityInput = {
    where: TouristSpotScalarWhereInput
    data: XOR<TouristSpotUpdateManyMutationInput, TouristSpotUncheckedUpdateManyWithoutCityInput>
  }

  export type TouristSpotScalarWhereInput = {
    AND?: TouristSpotScalarWhereInput | TouristSpotScalarWhereInput[]
    OR?: TouristSpotScalarWhereInput[]
    NOT?: TouristSpotScalarWhereInput | TouristSpotScalarWhereInput[]
    id?: StringFilter<"TouristSpot"> | string
    name?: StringFilter<"TouristSpot"> | string
    slug?: StringFilter<"TouristSpot"> | string
    cityId?: StringFilter<"TouristSpot"> | string
    image?: StringNullableFilter<"TouristSpot"> | string | null
    description?: StringNullableFilter<"TouristSpot"> | string | null
    createdAt?: DateTimeFilter<"TouristSpot"> | Date | string
    updatedAt?: DateTimeFilter<"TouristSpot"> | Date | string
  }

  export type ProductCityUpsertWithWhereUniqueWithoutCityInput = {
    where: ProductCityWhereUniqueInput
    update: XOR<ProductCityUpdateWithoutCityInput, ProductCityUncheckedUpdateWithoutCityInput>
    create: XOR<ProductCityCreateWithoutCityInput, ProductCityUncheckedCreateWithoutCityInput>
  }

  export type ProductCityUpdateWithWhereUniqueWithoutCityInput = {
    where: ProductCityWhereUniqueInput
    data: XOR<ProductCityUpdateWithoutCityInput, ProductCityUncheckedUpdateWithoutCityInput>
  }

  export type ProductCityUpdateManyWithWhereWithoutCityInput = {
    where: ProductCityScalarWhereInput
    data: XOR<ProductCityUpdateManyMutationInput, ProductCityUncheckedUpdateManyWithoutCityInput>
  }

  export type CityCreateWithoutSpotsInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    state: StateCreateNestedOneWithoutCitiesInput
    products?: ProductCityCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutSpotsInput = {
    id?: string
    name: string
    slug: string
    stateId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ProductCityUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutSpotsInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutSpotsInput, CityUncheckedCreateWithoutSpotsInput>
  }

  export type ProductTouristSpotCreateWithoutTouristSpotInput = {
    order?: number
    product: ProductCreateNestedOneWithoutTouristSpotsInput
  }

  export type ProductTouristSpotUncheckedCreateWithoutTouristSpotInput = {
    productId: string
    order?: number
  }

  export type ProductTouristSpotCreateOrConnectWithoutTouristSpotInput = {
    where: ProductTouristSpotWhereUniqueInput
    create: XOR<ProductTouristSpotCreateWithoutTouristSpotInput, ProductTouristSpotUncheckedCreateWithoutTouristSpotInput>
  }

  export type ProductTouristSpotCreateManyTouristSpotInputEnvelope = {
    data: ProductTouristSpotCreateManyTouristSpotInput | ProductTouristSpotCreateManyTouristSpotInput[]
    skipDuplicates?: boolean
  }

  export type CityUpsertWithoutSpotsInput = {
    update: XOR<CityUpdateWithoutSpotsInput, CityUncheckedUpdateWithoutSpotsInput>
    create: XOR<CityCreateWithoutSpotsInput, CityUncheckedCreateWithoutSpotsInput>
    where?: CityWhereInput
  }

  export type CityUpdateToOneWithWhereWithoutSpotsInput = {
    where?: CityWhereInput
    data: XOR<CityUpdateWithoutSpotsInput, CityUncheckedUpdateWithoutSpotsInput>
  }

  export type CityUpdateWithoutSpotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    state?: StateUpdateOneRequiredWithoutCitiesNestedInput
    products?: ProductCityUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutSpotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    stateId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ProductCityUncheckedUpdateManyWithoutCityNestedInput
  }

  export type ProductTouristSpotUpsertWithWhereUniqueWithoutTouristSpotInput = {
    where: ProductTouristSpotWhereUniqueInput
    update: XOR<ProductTouristSpotUpdateWithoutTouristSpotInput, ProductTouristSpotUncheckedUpdateWithoutTouristSpotInput>
    create: XOR<ProductTouristSpotCreateWithoutTouristSpotInput, ProductTouristSpotUncheckedCreateWithoutTouristSpotInput>
  }

  export type ProductTouristSpotUpdateWithWhereUniqueWithoutTouristSpotInput = {
    where: ProductTouristSpotWhereUniqueInput
    data: XOR<ProductTouristSpotUpdateWithoutTouristSpotInput, ProductTouristSpotUncheckedUpdateWithoutTouristSpotInput>
  }

  export type ProductTouristSpotUpdateManyWithWhereWithoutTouristSpotInput = {
    where: ProductTouristSpotScalarWhereInput
    data: XOR<ProductTouristSpotUpdateManyMutationInput, ProductTouristSpotUncheckedUpdateManyWithoutTouristSpotInput>
  }

  export type ProductCreateWithoutStatesInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutStatesInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutStatesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutStatesInput, ProductUncheckedCreateWithoutStatesInput>
  }

  export type StateCreateWithoutProductsInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    cities?: CityCreateNestedManyWithoutStateInput
  }

  export type StateUncheckedCreateWithoutProductsInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    cities?: CityUncheckedCreateNestedManyWithoutStateInput
  }

  export type StateCreateOrConnectWithoutProductsInput = {
    where: StateWhereUniqueInput
    create: XOR<StateCreateWithoutProductsInput, StateUncheckedCreateWithoutProductsInput>
  }

  export type ProductUpsertWithoutStatesInput = {
    update: XOR<ProductUpdateWithoutStatesInput, ProductUncheckedUpdateWithoutStatesInput>
    create: XOR<ProductCreateWithoutStatesInput, ProductUncheckedCreateWithoutStatesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutStatesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutStatesInput, ProductUncheckedUpdateWithoutStatesInput>
  }

  export type ProductUpdateWithoutStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type StateUpsertWithoutProductsInput = {
    update: XOR<StateUpdateWithoutProductsInput, StateUncheckedUpdateWithoutProductsInput>
    create: XOR<StateCreateWithoutProductsInput, StateUncheckedCreateWithoutProductsInput>
    where?: StateWhereInput
  }

  export type StateUpdateToOneWithWhereWithoutProductsInput = {
    where?: StateWhereInput
    data: XOR<StateUpdateWithoutProductsInput, StateUncheckedUpdateWithoutProductsInput>
  }

  export type StateUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cities?: CityUpdateManyWithoutStateNestedInput
  }

  export type StateUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cities?: CityUncheckedUpdateManyWithoutStateNestedInput
  }

  export type ProductCreateWithoutCitiesInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutCitiesInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    touristSpots?: ProductTouristSpotUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutCitiesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutCitiesInput, ProductUncheckedCreateWithoutCitiesInput>
  }

  export type CityCreateWithoutProductsInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    state: StateCreateNestedOneWithoutCitiesInput
    spots?: TouristSpotCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutProductsInput = {
    id?: string
    name: string
    slug: string
    stateId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    spots?: TouristSpotUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutProductsInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutProductsInput, CityUncheckedCreateWithoutProductsInput>
  }

  export type ProductUpsertWithoutCitiesInput = {
    update: XOR<ProductUpdateWithoutCitiesInput, ProductUncheckedUpdateWithoutCitiesInput>
    create: XOR<ProductCreateWithoutCitiesInput, ProductUncheckedCreateWithoutCitiesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutCitiesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutCitiesInput, ProductUncheckedUpdateWithoutCitiesInput>
  }

  export type ProductUpdateWithoutCitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutCitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    touristSpots?: ProductTouristSpotUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type CityUpsertWithoutProductsInput = {
    update: XOR<CityUpdateWithoutProductsInput, CityUncheckedUpdateWithoutProductsInput>
    create: XOR<CityCreateWithoutProductsInput, CityUncheckedCreateWithoutProductsInput>
    where?: CityWhereInput
  }

  export type CityUpdateToOneWithWhereWithoutProductsInput = {
    where?: CityWhereInput
    data: XOR<CityUpdateWithoutProductsInput, CityUncheckedUpdateWithoutProductsInput>
  }

  export type CityUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    state?: StateUpdateOneRequiredWithoutCitiesNestedInput
    spots?: TouristSpotUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    stateId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    spots?: TouristSpotUncheckedUpdateManyWithoutCityNestedInput
  }

  export type ProductCreateWithoutTouristSpotsInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayCreateNestedManyWithoutProductInput
    departures?: DepartureDateCreateNestedManyWithoutProductInput
    inclusions?: InclusionCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoCreateNestedOneWithoutProductInput
    states?: ProductStateCreateNestedManyWithoutProductInput
    cities?: ProductCityCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutTouristSpotsInput = {
    id?: string
    title: string
    subtitle?: string | null
    description: string
    heroImage: string
    durationDays: number
    packagePrice: Decimal | DecimalJsLike | number | string
    offerPrice?: Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    itineraryDays?: ItineraryDayUncheckedCreateNestedManyWithoutProductInput
    departures?: DepartureDateUncheckedCreateNestedManyWithoutProductInput
    inclusions?: InclusionUncheckedCreateNestedManyWithoutProductInput
    gallery?: ProductPhotoUncheckedCreateNestedOneWithoutProductInput
    states?: ProductStateUncheckedCreateNestedManyWithoutProductInput
    cities?: ProductCityUncheckedCreateNestedManyWithoutProductInput
    wishlistedBy?: WishlistItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutTouristSpotsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutTouristSpotsInput, ProductUncheckedCreateWithoutTouristSpotsInput>
  }

  export type TouristSpotCreateWithoutProductsInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    city: CityCreateNestedOneWithoutSpotsInput
  }

  export type TouristSpotUncheckedCreateWithoutProductsInput = {
    id?: string
    name: string
    slug: string
    cityId: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TouristSpotCreateOrConnectWithoutProductsInput = {
    where: TouristSpotWhereUniqueInput
    create: XOR<TouristSpotCreateWithoutProductsInput, TouristSpotUncheckedCreateWithoutProductsInput>
  }

  export type ProductUpsertWithoutTouristSpotsInput = {
    update: XOR<ProductUpdateWithoutTouristSpotsInput, ProductUncheckedUpdateWithoutTouristSpotsInput>
    create: XOR<ProductCreateWithoutTouristSpotsInput, ProductUncheckedCreateWithoutTouristSpotsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutTouristSpotsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutTouristSpotsInput, ProductUncheckedUpdateWithoutTouristSpotsInput>
  }

  export type ProductUpdateWithoutTouristSpotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUpdateOneWithoutProductNestedInput
    states?: ProductStateUpdateManyWithoutProductNestedInput
    cities?: ProductCityUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutTouristSpotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    subtitle?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    heroImage?: StringFieldUpdateOperationsInput | string
    durationDays?: IntFieldUpdateOperationsInput | number
    packagePrice?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    offerPrice?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    isQuickGetaway?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    itineraryDays?: ItineraryDayUncheckedUpdateManyWithoutProductNestedInput
    departures?: DepartureDateUncheckedUpdateManyWithoutProductNestedInput
    inclusions?: InclusionUncheckedUpdateManyWithoutProductNestedInput
    gallery?: ProductPhotoUncheckedUpdateOneWithoutProductNestedInput
    states?: ProductStateUncheckedUpdateManyWithoutProductNestedInput
    cities?: ProductCityUncheckedUpdateManyWithoutProductNestedInput
    wishlistedBy?: WishlistItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type TouristSpotUpsertWithoutProductsInput = {
    update: XOR<TouristSpotUpdateWithoutProductsInput, TouristSpotUncheckedUpdateWithoutProductsInput>
    create: XOR<TouristSpotCreateWithoutProductsInput, TouristSpotUncheckedCreateWithoutProductsInput>
    where?: TouristSpotWhereInput
  }

  export type TouristSpotUpdateToOneWithWhereWithoutProductsInput = {
    where?: TouristSpotWhereInput
    data: XOR<TouristSpotUpdateWithoutProductsInput, TouristSpotUncheckedUpdateWithoutProductsInput>
  }

  export type TouristSpotUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutSpotsNestedInput
  }

  export type TouristSpotUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    cityId?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WishlistItemCreateManyUserInput = {
    productId: string
    createdAt?: Date | string
  }

  export type WishlistItemUpdateWithoutUserInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutWishlistedByNestedInput
  }

  export type WishlistItemUncheckedUpdateWithoutUserInput = {
    productId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WishlistItemUncheckedUpdateManyWithoutUserInput = {
    productId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItineraryDayCreateManyProductInput = {
    id?: string
    dayNumber: number
    image?: string | null
    description: string
  }

  export type DepartureDateCreateManyProductInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    totalSeats?: number
    availableSeats?: number
  }

  export type InclusionCreateManyProductInput = {
    id?: string
    category: $Enums.InclusionType
    title: string
    description: string
  }

  export type ProductStateCreateManyProductInput = {
    stateId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductCityCreateManyProductInput = {
    cityId: string
    order?: number
    isPrimary?: boolean
  }

  export type ProductTouristSpotCreateManyProductInput = {
    touristSpotId: string
    order?: number
  }

  export type WishlistItemCreateManyProductInput = {
    userId: string
    createdAt?: Date | string
  }

  export type ItineraryDayUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
  }

  export type ItineraryDayUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
  }

  export type ItineraryDayUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayNumber?: IntFieldUpdateOperationsInput | number
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
  }

  export type DepartureDateUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
  }

  export type DepartureDateUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
  }

  export type DepartureDateUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    totalSeats?: IntFieldUpdateOperationsInput | number
    availableSeats?: IntFieldUpdateOperationsInput | number
  }

  export type InclusionUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type InclusionUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type InclusionUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    category?: EnumInclusionTypeFieldUpdateOperationsInput | $Enums.InclusionType
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type ProductStateUpdateWithoutProductInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
    state?: StateUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductStateUncheckedUpdateWithoutProductInput = {
    stateId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductStateUncheckedUpdateManyWithoutProductInput = {
    stateId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductCityUpdateWithoutProductInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
    city?: CityUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductCityUncheckedUpdateWithoutProductInput = {
    cityId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductCityUncheckedUpdateManyWithoutProductInput = {
    cityId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductTouristSpotUpdateWithoutProductInput = {
    order?: IntFieldUpdateOperationsInput | number
    touristSpot?: TouristSpotUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ProductTouristSpotUncheckedUpdateWithoutProductInput = {
    touristSpotId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductTouristSpotUncheckedUpdateManyWithoutProductInput = {
    touristSpotId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type WishlistItemUpdateWithoutProductInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutWishlistNestedInput
  }

  export type WishlistItemUncheckedUpdateWithoutProductInput = {
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WishlistItemUncheckedUpdateManyWithoutProductInput = {
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CityCreateManyStateInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductStateCreateManyStateInput = {
    productId: string
    order?: number
    isPrimary?: boolean
  }

  export type CityUpdateWithoutStateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    spots?: TouristSpotUpdateManyWithoutCityNestedInput
    products?: ProductCityUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutStateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    spots?: TouristSpotUncheckedUpdateManyWithoutCityNestedInput
    products?: ProductCityUncheckedUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateManyWithoutStateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductStateUpdateWithoutStateInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
    product?: ProductUpdateOneRequiredWithoutStatesNestedInput
  }

  export type ProductStateUncheckedUpdateWithoutStateInput = {
    productId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductStateUncheckedUpdateManyWithoutStateInput = {
    productId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type TouristSpotCreateManyCityInput = {
    id?: string
    name: string
    slug: string
    image?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductCityCreateManyCityInput = {
    productId: string
    order?: number
    isPrimary?: boolean
  }

  export type TouristSpotUpdateWithoutCityInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ProductTouristSpotUpdateManyWithoutTouristSpotNestedInput
  }

  export type TouristSpotUncheckedUpdateWithoutCityInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ProductTouristSpotUncheckedUpdateManyWithoutTouristSpotNestedInput
  }

  export type TouristSpotUncheckedUpdateManyWithoutCityInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCityUpdateWithoutCityInput = {
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
    product?: ProductUpdateOneRequiredWithoutCitiesNestedInput
  }

  export type ProductCityUncheckedUpdateWithoutCityInput = {
    productId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductCityUncheckedUpdateManyWithoutCityInput = {
    productId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    isPrimary?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductTouristSpotCreateManyTouristSpotInput = {
    productId: string
    order?: number
  }

  export type ProductTouristSpotUpdateWithoutTouristSpotInput = {
    order?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutTouristSpotsNestedInput
  }

  export type ProductTouristSpotUncheckedUpdateWithoutTouristSpotInput = {
    productId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ProductTouristSpotUncheckedUpdateManyWithoutTouristSpotInput = {
    productId?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}