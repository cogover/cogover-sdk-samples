# Cogover SDK Samples

[English](README.md) | [Tiếng Việt](README.vi.md)

Bộ sample chạy được cho mọi public API của [`@cogover/sdk`](https://www.npmjs.com/package/@cogover/sdk),
TypeScript SDK dành cho Cogover Custom Backend Module. **Mỗi file là một HTTP route**: chạy project
trên máy local, mở catalog tại URL của project và `curl` bất kỳ sample nào. Record trigger nằm ngay
cạnh các route. Dùng repository này để thử một API trước khi dùng thật, hoặc làm chỉ mục tra cứu:
mỗi sample ghi rõ những SDK API mà nó minh họa.

Project được dựng từ
[Custom Backend Module starter](https://github.com/cogover/custom-backend-module-starter-project),
nên phát triển local, kiểm thử và publish hoạt động giống hệt starter. Bộ sample bám theo version
`@cogover/sdk` được ghim trong `package.json`.

## Có gì bên trong

- `src/samples/<nhóm>/<tên>.ts`: mỗi file một sample, mỗi sample một route, gom theo nhóm API của
  SDK (router, response, record, filter, danh tính, state, lock, fetch, schema, logging, lỗi, push,
  job, secret, mật mã, inbound webhook, cơ cấu tổ chức, thông báo, email, giới hạn, action, Process,
  AI Agent).
- `src/triggers/`: record trigger before-change và after-change trên Object demo `sample_order`.
- `src/jobs/`: một background job chạy khi enqueue, một job chạy theo lịch và các job nhận kết quả của
  Process hoặc lượt chạy AI Agent, khai báo bằng `defineJob`.
- `src/actions/`: một Custom Module Action đọc và một action ghi, khai báo bằng `defineAction` và bộ
  dựng schema `s`, để Process và AI Agent của Workspace gọi.
- `src/routers/<nhóm>.ts`: mỗi nhóm sample một router, chỉ gồm `createRouter()` và các dòng đăng ký
  route; `src/main.ts` gắn từng router bằng `router.route(prefix, areaRouter)` (SDK 0.18.0; xem
  [Giữ module nạp nhanh](#giữ-module-nạp-nhanh)).
- `GET /`: catalog (`src/catalog.ts`). Liệt kê mọi sample kèm route, các SDK API được minh họa, file
  nguồn và một lệnh `curl` chạy ngay được.
- `src/entries/define-script.ts`: kiểu entry point một endpoint (`defineScript`) thay cho router.
- `src/workspace.d.ts`: khai báo kiểu của hai Object demo, nhờ đó mọi lời gọi record đều được
  kiểm tra kiểu.
- `npm run coverage`: báo lỗi khi một public export của SDK đang cài chưa có sample.

## Yêu cầu

- Node.js 20 trở lên và Cogover Dev CLI 0.20 trở lên (`npm install --global @cogover/dev-cli`); từ 0.22
  thì `cogover-dev publish` in Load profile, từ 0.23 thì liệt kê các chỗ của từng cảnh báo Runtime V2 và có
  thêm `cogover-dev run --runtime-v2`.
- Workspace có Runtime hỗ trợ `router.route()` (`@cogover/sdk` 0.18.0): mọi nhóm sample được gắn bằng
  hàm này, và Workspace build project bằng SDK của chính Runtime của nó, nên publish lên Workspace chưa
  hỗ trợ sẽ thất bại.
- Với các sample `28-formatting` và `21-notifications/order-approval.ts`, Workspace có Runtime hỗ trợ
  `@cogover/sdk` 0.19.0 (`formatNumber`, `formatVnd`, `formatUsd`, `formatDate`, `compareVietnamese`,
  `sortVietnamese`); publish lên Workspace cũ hơn sẽ thất bại với lỗi biên dịch nêu tên hàm.
- Với `28-formatting/time-zones.ts`, Workspace có Runtime hỗ trợ `@cogover/sdk` 0.20.0 (các hàm múi giờ
  `formatInTimeZone`, `toZonedParts`, `fromZonedParts`, ...). Cả repository là một project nên chỉ publish được lên
  Workspace như vậy; với Workspace cũ hơn, hãy bỏ sample đó khỏi `src/routers/formatting.ts` và
  `src/samples/index.ts`.
- TypeScript 5.0 trở lên, phiên bản mà `@cogover/sdk` 0.13 yêu cầu; `npm install` cài sẵn phiên bản phù hợp.
- Một Workspace Cogover mà bạn có quyền tạo Object và tạo Project Custom Backend Module.
- Project key để tạo Development Session khi phát triển local, và Workspace API key nếu publish.

## Bắt đầu nhanh

1. Cài dependency:

   ```bash
   git clone https://github.com/cogover/cogover-sdk-samples.git
   cd cogover-sdk-samples
   npm install
   ```

2. Tạo hai Object demo `sample_customer` và `sample_order` trong Workspace. Import
   [`setup/sdk-sample-objects.xlsx`](setup/sdk-sample-objects.xlsx) hoặc làm theo
   [`setup/objects.md`](setup/objects.md). Bật **Unique** cho `sample_customer.email`.

3. Tạo một Project Custom Backend Module trong Workspace, rồi cấu hình project local:

   ```bash
   cp cogover.example.json cogover.json
   ```

   Điền `runtimeUrl` (HTTPS origin của Workspace), `projectId` và `projectSlug`. Identity policy
   của Project quyết định các sample được làm gì; xem mục quyền trong `setup/objects.md`.

4. Đăng nhập bằng Project key và kiểm tra cấu hình:

   ```bash
   cogover-dev login --profile <project-slug>
   cogover-dev doctor --profile <project-slug>
   ```

5. Khởi chạy local server thông qua Development Session:

   ```bash
   COGOVER_LOCAL_PORT=3100 cogover-dev run --profile <project-slug> -- npm run dev
   ```

6. Mở catalog và thử một sample. Mọi lệnh `curl` trong catalog dùng biến `$BASE`. Catalog nằm
   ngay tại URL của project, không có dấu `/` ở cuối:

   ```bash
   BASE=http://127.0.0.1:3100/api/v1/ts-projects/<project-slug>
   curl -s "$BASE" | jq '.samples[] | {id, method, path}'
   curl -s "$BASE/router/hello"
   curl -s -X POST "$BASE/records/create" -H "Content-Type: application/json" --data '{"name":"Laptop order","subtotal":1500}'
   ```

Local server luôn cần Development Session, kể cả với các sample không gọi tới Cogover: server
đọc snapshot invocation từ session. `npm test` kiểm tra các sample không cần session (router,
response, invocation, lỗi) mà không cần đăng nhập.

## Danh mục sample

Các bảng dưới đây được sinh từ catalog bằng `npm run catalog -- --write`.

<!-- catalog:start -->

### Router và request context

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /router/hello` | [01-router/hello.ts](src/samples/01-router/hello.ts) | `createRouter`, `router.get`, `router.addRoute`, `router.toHandler`, `ScriptHandler` | The smallest route: return a plain object and Cogover sends it as JSON with status 200. |
| `GET /router/path-params/:orderId/:lineNo` | [01-router/path-params.ts](src/samples/01-router/path-params.ts) | `request.params`, `ScriptPathParams` | Dynamic segments `:orderId` and `:lineNo` arrive percent-decoded in request.params. |
| `GET /router/query` | [01-router/query.ts](src/samples/01-router/query.ts) | `request.query`, `ScriptQuery` | request.query: single values are strings, repeated names become readonly arrays. |
| `GET /router/headers` | [01-router/headers.ts](src/samples/01-router/headers.ts) | `request.headers`, `ScriptHeaders` | request.headers: lower-case, allowlisted by Cogover; credentials are never exposed. |
| `POST /router/body` | [01-router/body.ts](src/samples/01-router/body.ts) | `request.body`, `ScriptRequest`, `ValidationError` | A typed JSON body via request.body, validated at runtime; invalid input throws ValidationError (HTTP 400). |
| `POST /router/input-vs-body` | [01-router/input-vs-body.ts](src/samples/01-router/input-vs-body.ts) | `context.input`, `request.method`, `request.path`, `RequestMethod` | The difference between context.input (whole invocation input) and request.body (business payload). |

### HTTP response

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /response/json` | [02-response/json-status.ts](src/samples/02-response/json-status.ts) | `response.json`, `ResponseApi`, `ResponseInit`, `ResponseHeaderValue`, `ScriptResponse` | response.json() with a custom status (201) and response headers. |
| `GET /response/text` | [02-response/text.ts](src/samples/02-response/text.ts) | `response.text` | response.text(): a plain-text body with an optional status and headers. |
| `GET /response/bytes` | [02-response/bytes.ts](src/samples/02-response/bytes.ts) | `response.bytes`, `BinaryResponseInit` | response.bytes(): binary body (here a CSV download) with a custom content type. |
| `DELETE /response/empty` | [02-response/empty.ts](src/samples/02-response/empty.ts) | `response.empty` | response.empty() (204, no body) versus returning null (200 with a JSON null). |
| `GET /response/redirect` | [02-response/redirect.ts](src/samples/02-response/redirect.ts) | `response.redirect` | response.redirect(): a 302 (or 301/303/307/308) redirect to an absolute or relative location. |

### Danh tính của invocation

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /invocation` | [03-invocation/invocation.ts](src/samples/03-invocation/invocation.ts) | `context.invocation`, `InvocationContext`, `UserInvocationContext`, `SystemInvocationContext`, `InboundInvocationContext`, `CurrentWorkspace`, `CurrentUser`, `CurrentWorkspaceMembership`, `CurrentWorkspaceRole` | context.invocation: who is calling (user, system or inbound webhook) and which workspace, without a data request. |
| `GET /invocation/role-check` | [03-invocation/role-check.ts](src/samples/03-invocation/role-check.ts) | `CurrentWorkspaceMembership.isSuperAdmin`, `CurrentWorkspaceMembership.roles`, `CurrentWorkspaceRole` | membership.isSuperAdmin and membership.roles: allow an action for Super Admins or holders of one role, compared by id. |

### Record: đọc

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /records/get/:recordId` | [04-records-read/get.ts](src/samples/04-records-read/get.ts) | `data.object`, `records.get`, `GetRecordOptions`, `FieldSelection`, `SelectedFields`, `CogoverRecord`, `ObjectClient`, `FileValue` | records.get(id, { fields }): read the listed fields of one record; null when missing or not visible to the caller. |
| `POST /records/get-many` | [04-records-read/get-many.ts](src/samples/04-records-read/get-many.ts) | `records.getMany`, `GetManyOptions`, `GetManyResult` | records.getMany(ids, { fields }): read up to 200 records in one call and index them by ID. |
| `GET /records/list` | [04-records-read/list.ts](src/samples/04-records-read/list.ts) | `records.list`, `ListOptions`, `RecordPage`, `RecordsApi` | records.list({ fields, orderBy, limit, cursor }): one page of records with total and nextCursor. |
| `GET /records/list-paging` | [04-records-read/list-paging.ts](src/samples/04-records-read/list-paging.ts) | `records.list`, `RecordPage.nextCursor`, `CogoverRecordId` | Follow records.list() cursors page by page until nextCursor is absent (bounded by maxPages). |
| `GET /records/fields-all/:recordId` | [04-records-read/fields-all.ts](src/samples/04-records-read/fields-all.ts) | `records.get`, `fields: "*"`, `FieldSelection`, `CogoverRecord` | records.get(id, { fields: "*" }): read every field the identity and the project policy may read. |
| `GET /records/expand-lookups` | [04-records-read/expand-lookups.ts](src/samples/04-records-read/expand-lookups.ts) | `records.list`, `expandLookups: true`, `RecordReference`, `RecordReference.fields` | records.list({ fields, expandLookups: true }): orders with their customer's name and fields, and createdBy.name. |
| `GET /records/expand-lookups/fields` | [04-records-read/expand-lookups-fields.ts](src/samples/04-records-read/expand-lookups-fields.ts) | `records.list`, `expandLookups`, `ExpandLookups`, `SelectedFields`, `RecordReference.fields` | records.list({ fields, expandLookups: { customer: [...] } }): expand one lookup with chosen fields of the linked record. |
| `GET /records/aggregate` | [04-records-read/aggregate.ts](src/samples/04-records-read/aggregate.ts) | `records.aggregate`, `AggregateOptions`, `AggregateMetric`, `AggregateResult`, `AggregateValues` | records.aggregate({ where, metrics }): count, countDistinct, sum, avg, min and max over the matching orders. |
| `GET /records/aggregate/by-customer` | [04-records-read/aggregate-group.ts](src/samples/04-records-read/aggregate-group.ts) | `records.aggregate`, `GroupedAggregateOptions`, `AggregateGroupResult`, `AggregateGroup`, `AggregateGroupKey` | records.aggregate({ groupBy, metrics, limit }): orders and revenue per customer, with truncated when there are more groups. |

### Record: ghi

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /records/create` | [05-records-write/create.ts](src/samples/05-records-write/create.ts) | `records.create`, `CreateFields`, `CogoverRecordId`, `WriteObjectClient`, `RecordWritesApi` | records.create(fields): create one record and get its CogoverRecordId. |
| `PATCH /records/update/:recordId` | [05-records-write/update.ts](src/samples/05-records-write/update.ts) | `records.update`, `UpdateFields`, `CogoverRecordId` | records.update(id, fields): change some fields of one record; null clears a field. |
| `POST /records/batch-insert` | [05-records-write/batch-insert.ts](src/samples/05-records-write/batch-insert.ts) | `records.batchInsert`, `BatchWriteResponse`, `BatchWriteRowResult` | records.batchInsert(records): create up to 200 records; inspect the per-row results. |
| `POST /records/batch-update` | [05-records-write/batch-update.ts](src/samples/05-records-write/batch-update.ts) | `records.batchUpdate`, `BatchUpdateItem` | records.batchUpdate(items): set a status on up to 200 records in one call. |
| `POST /records/upsert` | [05-records-write/upsert.ts](src/samples/05-records-write/upsert.ts) | `records.upsertByUniqueField`, `UpsertFields`, `UpsertResult` | records.upsertByUniqueField("email", fields): update the matching customer or create it. |
| `DELETE /records/delete-many` | [05-records-write/delete-many.ts](src/samples/05-records-write/delete-many.ts) | `records.deleteMany`, `DeleteResult`, `CogoverApiError.r` | records.deleteMany(ids): delete orders (or customers with object: "sample_customer"); compare deleted with the request. |
| `POST /records/lookup-reference` | [05-records-write/lookup-reference.ts](src/samples/05-records-write/lookup-reference.ts) | `RecordReference`, `records.create`, `records.get`, `expandLookups` | Write a lookup field with an ID and read it back as a RecordReference, without and with expandLookups. |
| `POST /records/field-values` | [05-records-write/field-values.ts](src/samples/05-records-write/field-values.ts) | `UrlValue`, `CreateFields`, `UpdateFields`, `records.create`, `records.update`, `records.get`, `records.deleteMany` | Value formats per field type (text, boolean, choice, UrlValue, number) and clearing with null. |
| `POST /records/parallel-writes` | [05-records-write/parallel-writes.ts](src/samples/05-records-write/parallel-writes.ts) | `records.getMany`, `records.batchUpdate`, `records.batchInsert`, `limits.usage` | Parallel calls with Promise.all: records.getMany, records.batchUpdate and records.batchInsert confirm orders and create follow-ups in 5 calls. |

### Filter và sắp xếp

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /filters/operators` | [06-filters/operators.ts](src/samples/06-filters/operators.ts) | `object.fields`, `FieldReferences`, `FieldReference`, `FilterCondition`, `FilterOperator`, `records.list` | All FieldReference operators (eq, neq, gt, gte, lt, lte, like, notLike, startsWith, endsWith, in, notIn, isNull, notNull, between) plus tagsIn on an array field; run one with ?op=. |
| `GET /filters/and-or` | [06-filters/and-or.ts](src/samples/06-filters/and-or.ts) | `and`, `or`, `FilterGroup`, `FilterExpression` | and()/or(): combine conditions into nested FilterGroup expressions. |
| `GET /filters/sort` | [06-filters/sort.ts](src/samples/06-filters/sort.ts) | `FieldReference.asc`, `FieldReference.desc`, `SortExpression`, `ListOptions.orderBy` | orderBy with several SortExpressions (asc/desc), including the system field updated. |
| `GET /filters/system-fields` | [06-filters/system-fields.ts](src/samples/06-filters/system-fields.ts) | `FieldReferences (id, created, updated, created_by)` | Filter by the system fields id, created, updated and created_by. |
| `POST /filters/raw-expression` | [06-filters/raw-expression.ts](src/samples/06-filters/raw-expression.ts) | `FilterCondition`, `FilterGroup`, `FilterExpression`, `FilterOperator` | Build FilterCondition/FilterGroup objects from request data instead of the typed field helpers. |

### Danh tính thực thi

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /identity/as-user/:personnelId` | [07-identity/as-user.ts](src/samples/07-identity/as-user.ts) | `data.asUser`, `AsUserDataApi`, `AsUserObjectClient`, `AsUserRecordsApi`, `PermissionDeniedError` | data.asUser(personnelId): read records with another person's permissions (needs identity approval). |
| `GET /identity/as-user/:personnelId/aggregate` | [07-identity/as-user-aggregate.ts](src/samples/07-identity/as-user-aggregate.ts) | `data.asUser`, `records.aggregate`, `AsUserAggregateMetric`, `AsUserRecordsApi`, `AggregateResult` | data.asUser(personnelId).records.aggregate({ metrics }): order totals visible to another person, with the metrics asUser() allows. |
| `GET /identity/as-system` | [07-identity/as-system.ts](src/samples/07-identity/as-system.ts) | `data.asSystem`, `DataApi`, `data.object` | data.asSystem(): compare the records visible to the caller with those visible to the system. |

### Project state

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /state/get/:key` | [08-state/get.ts](src/samples/08-state/get.ts) | `context.state`, `ProjectState`, `state.namespace`, `namespace.get`, `StateNamespace`, `StateEntry` | state.namespace(name).get(key): read a durable JSON entry (value, version, timestamps) or null. |
| `PUT /state/set/:key` | [08-state/set.ts](src/samples/08-state/set.ts) | `namespace.set`, `StateWriteOptions` | namespace.set(key, value, { ttlSeconds }): upsert a JSON value with an optional expiry. |
| `DELETE /state/delete/:key` | [08-state/delete.ts](src/samples/08-state/delete.ts) | `namespace.delete`, `StateDeleteOptions`, `StateConflictError` | namespace.delete(key, { expectedVersion }): delete an entry, optionally only at a known version. |
| `POST /state/counter/:key` | [08-state/counter.ts](src/samples/08-state/counter.ts) | `namespace.get`, `namespace.set`, `StateWriteOptions.expectedVersion`, `StateConflictError` | Increment a counter safely with expectedVersion (compare-and-set) and retry on StateConflictError. |

### Distributed lock

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /locks/with-lock/:key` | [09-locks/with-lock.ts](src/samples/09-locks/with-lock.ts) | `context.locks`, `DistributedLocks`, `locks.withLock`, `LockOptions`, `LockUnavailableError` | locks.withLock(key, options, callback): run a protected section and release automatically. |
| `POST /locks/acquire/:key` | [09-locks/acquire-release.ts](src/samples/09-locks/acquire-release.ts) | `locks.acquire`, `LockLease`, `lease.renew`, `lease.release`, `LockLostError` | locks.acquire() / lease.renew() / lease.release(): manual lease control, null when busy. |

### HTTP fetch ra ngoài

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /fetch/get-json` | [10-fetch/get-json.ts](src/samples/10-fetch/get-json.ts) | `fetch`, `CogoverFetchResponse`, `CogoverFetchHeaders`, `response.json` | fetch(url): GET a public HTTPS resource and read the JSON body (latest @cogover/sdk version). |
| `POST /fetch/post-json` | [10-fetch/post-json.ts](src/samples/10-fetch/post-json.ts) | `fetch`, `CogoverFetchInit` | fetch(url, { method: "POST", headers, body, timeoutMs }): send JSON to an external HTTPS API. |
| `GET /fetch/errors` | [10-fetch/error-handling.ts](src/samples/10-fetch/error-handling.ts) | `fetch`, `CogoverApiError`, `RateLimitError`, `ValidationError` | Catch fetch failures: CogoverApiError codes (FETCH_TIMEOUT, FETCH_BLOCKED, ...), RateLimitError, ValidationError. |
| `GET /fetch/credential` | [10-fetch/credential.ts](src/samples/10-fetch/credential.ts) | `fetch`, `CogoverFetchInit.credential` | fetch(url, { credential }): let Cogover attach a stored credential; the code never sees the value. |

### Schema

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /schema/object` | [11-schema/object-metadata.ts](src/samples/11-schema/object-metadata.ts) | `context.schema`, `SchemaApi`, `schema.object`, `ObjectMetadata` | schema.object(slug): fields, types, flags and choice options of an Object. |

### Logging

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /log/levels` | [12-logging/levels.ts](src/samples/12-logging/levels.ts) | `context.log`, `ScriptLogger`, `log.debug`, `log.info`, `log.warn`, `log.error` | log.debug/info/warn/error(message, details): write structured entries to the project log. |

### Lỗi

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /errors/catch/:recordId` | [13-errors/catch-api-error.ts](src/samples/13-errors/catch-api-error.ts) | `CogoverApiError`, `CogoverApiError.code`, `CogoverApiError.r`, `NotFoundError`, `PermissionDeniedError` | Catch CogoverApiError (and subclasses) from a data call and return a custom { r, msg } response. |
| `GET /errors/not-found/:recordId` | [13-errors/not-found.ts](src/samples/13-errors/not-found.ts) | `NotFoundError` | Throw NotFoundError when a record is missing: Cogover answers HTTP 404 with code NOT_FOUND. |
| `POST /errors/validation` | [13-errors/validation.ts](src/samples/13-errors/validation.ts) | `ValidationError` | Throw ValidationError for bad input: Cogover answers HTTP 400 with code VALIDATION_ERROR. |
| `GET /errors/mapping/:name` | [13-errors/error-mapping.ts](src/samples/13-errors/error-mapping.ts) | `CogoverApiError`, `NotFoundError`, `ValidationError`, `PermissionDeniedError`, `RateLimitError`, `RetryableError`, `StateConflictError`, `LockUnavailableError`, `LockLostError` | Throw each public error class to see its HTTP status; /errors/mapping/list shows the table. |

### Push message

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /push/refresh-records` | [14-push/refresh-records.ts](src/samples/14-push/refresh-records.ts) | `context.push`, `PushApi`, `push.refreshRecords`, `PushOptions` | push.refreshRecords(object, recordIds, options): make open record pages reload. |
| `POST /push/toast` | [14-push/toast.ts](src/samples/14-push/toast.ts) | `push.toast`, `ToastMessage`, `ToastLink`, `ToastPosition`, `ToastSize`, `PushRecipients` | push.toast(message, options): show a notification to record viewers or to specific people. |
| `POST /push/message` | [14-push/message.ts](src/samples/14-push/message.ts) | `push.message`, `BackgroundMessage`, `BackgroundContentType` | push.message({ content, contentType, object, recordIds }): a silent message for custom components. |

### Tương thích

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /legacy/create-greeting` | [15-legacy/create-greeting.ts](src/samples/15-legacy/create-greeting.ts) | `createGreeting` | createGreeting(name): the SDK 0.1.x compatibility helper. |

### Background job

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /jobs/enqueue` | [16-jobs/enqueue.ts](src/samples/16-jobs/enqueue.ts) | `context.jobs`, `JobsApi`, `jobs.enqueue`, `EnqueueOptions`, `EnqueueResult`, `defineJob` | jobs.enqueue(key, payload, { idempotencyKey }): start a background job run; duplicate keys return the existing run. |
| `POST /jobs/enqueue-delayed` | [16-jobs/enqueue-delayed.ts](src/samples/16-jobs/enqueue-delayed.ts) | `jobs.enqueue`, `EnqueueOptions.delayMs`, `EnqueueOptions.runAt`, `JobSchedule` | jobs.enqueue(key, null, { delayMs } \| { runAt }): run a job later instead of as soon as possible. |

### Secret

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /secrets/get/:name` | [17-secrets/get.ts](src/samples/17-secrets/get.ts) | `context.secrets`, `SecretsApi`, `secrets.get` | secrets.get(name): read a project secret without ever exposing its value. |

### Mật mã

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /crypto/sha256` | [18-crypto/sha256.ts](src/samples/18-crypto/sha256.ts) | `crypto`, `context.crypto`, `CryptoApi`, `crypto.sha256` | crypto.sha256(data, encoding): SHA-256 of a string or bytes as hex or base64. |
| `POST /crypto/hmac` | [18-crypto/hmac.ts](src/samples/18-crypto/hmac.ts) | `crypto.hmacSha256` | crypto.hmacSha256(key \| { secret }, data): sign data with a key or with a project secret you never read. |
| `POST /crypto/verify` | [18-crypto/verify-signature.ts](src/samples/18-crypto/verify-signature.ts) | `crypto.hmacSha256`, `crypto.timingSafeEqual` | Recompute an HMAC and compare it with crypto.timingSafeEqual() to verify a signature. |
| `POST /crypto/timing-safe-equal` | [18-crypto/timing-safe-equal.ts](src/samples/18-crypto/timing-safe-equal.ts) | `crypto.timingSafeEqual` | crypto.timingSafeEqual(a, b): compare tokens or signatures in constant time. |
| `GET /crypto/random` | [18-crypto/random.ts](src/samples/18-crypto/random.ts) | `crypto.randomBytes`, `crypto.randomUUID` | crypto.randomBytes(length) and crypto.randomUUID(): secure tokens, nonces and IDs. |
| `POST /crypto/aes/encrypt` | [18-crypto/aes-encrypt.ts](src/samples/18-crypto/aes-encrypt.ts) | `crypto.aesEncrypt`, `AesKey`, `AesMode`, `AesEncryptOptions`, `AesEncryptResult`, `BinaryEncoding` | crypto.aesEncrypt(key \| { secret }, data, options): AES-GCM or AES-CBC with a new random IV. |
| `POST /crypto/aes/decrypt` | [18-crypto/aes-decrypt.ts](src/samples/18-crypto/aes-decrypt.ts) | `crypto.aesDecrypt`, `AesDecryptOptions`, `DecryptOutput` | crypto.aesDecrypt(key \| { secret }, ciphertext, { iv, tag?, aad?, output? }): decrypt and authenticate. |
| `POST /crypto/rsa/encrypt` | [18-crypto/rsa-encrypt.ts](src/samples/18-crypto/rsa-encrypt.ts) | `crypto.rsaEncrypt`, `AsymmetricKey`, `RsaEncryptOptions`, `RsaPadding` | crypto.rsaEncrypt(publicKey, data, { padding? }): encrypt a small value with an RSA public key. |
| `POST /crypto/rsa/decrypt` | [18-crypto/rsa-decrypt.ts](src/samples/18-crypto/rsa-decrypt.ts) | `crypto.rsaDecrypt`, `SecretKeyReference`, `RsaDecryptOptions`, `DecryptOutput` | crypto.rsaDecrypt({ secret }, ciphertext, { padding?, output? }): decrypt with a private key kept in a secret. |
| `POST /crypto/sign` | [18-crypto/sign.ts](src/samples/18-crypto/sign.ts) | `crypto.sign`, `SignatureAlgorithm`, `SignatureOptions` | crypto.sign(algorithm, { secret }, data, options): RSA, RSA-PSS or ECDSA signature with a private key kept in a secret. |
| `POST /crypto/verify-public-key` | [18-crypto/verify-public-key.ts](src/samples/18-crypto/verify-public-key.ts) | `crypto.verify`, `AsymmetricKey`, `SignatureAlgorithm`, `SignatureOptions` | crypto.verify(algorithm, publicKey, data, signature, options): check an RSA or ECDSA signature. |
| `POST /crypto/jwt/verify` | [18-crypto/jwt-verify.ts](src/samples/18-crypto/jwt-verify.ts) | `crypto.verify`, `AsymmetricKey`, `SignatureAlgorithm`, `SignatureOptions` | Verify an RS256, PS256 or ES256 JWT with crypto.verify() and base64url signatures, then check exp and nbf. |

### Inbound webhook

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /hooks/ping` | [19-inbound/hooks-ping.ts](src/samples/19-inbound/hooks-ping.ts) | `InboundInvocationContext`, `invocation.inbound`, `request.rawBody`, `request.contentType` | A webhook route under /hooks/: accept only inbound calls and echo invocation.inbound and the raw body. |
| `POST /hooks/order-events` | [19-inbound/hooks-order-events.ts](src/samples/19-inbound/hooks-order-events.ts) | `invocation.identity`, `request.rawBody`, `crypto.hmacSha256`, `crypto.timingSafeEqual`, `jobs.enqueue` | Webhook receiver: verify an HMAC signature over request.rawBody with a secret, then enqueue a job keyed by the event ID. |

### Cơ cấu tổ chức

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /org/me` | [20-org/me.ts](src/samples/20-org/me.ts) | `org.me`, `OrgApi`, `OrgPersonnel`, `OrgMembership`, `OrgPersonnelDisplay`, `OrgReadOptions` | org.me: the caller's departments, positions and manager level, with names when ?display=true. |
| `GET /org/personnel` | [20-org/personnel-many.ts](src/samples/20-org/personnel-many.ts) | `org.personnel.getMany`, `OrgPersonnelApi`, `OrgGetManyResult` | org.personnel.getMany: names and departments of up to 200 personnel, with the IDs that are not active personnel. |
| `GET /org/departments/tree` | [20-org/department-tree.ts](src/samples/20-org/department-tree.ts) | `org.departments.tree`, `OrgDepartmentsApi`, `OrgTreeOptions`, `OrgDepartmentNode`, `OrgNameDisplay` | org.departments.tree: the department tree with names, from every root or ?rootId=, limited by ?depth=. |
| `GET /org/departments/:departmentId/members` | [20-org/department-members.ts](src/samples/20-org/department-members.ts) | `org.departments.members`, `org.departments.ancestors`, `OrgDepartmentMembersOptions`, `OrgPageOptions`, `OrgPage`, `OrgMember`, `OrgDepartment` | org.departments.members and ancestors: a page of members with names, the breadcrumb, and cursor paging. |
| `GET /org/positions` | [20-org/positions.ts](src/samples/20-org/positions.ts) | `org.positions.list`, `org.positions.get`, `org.positions.members`, `OrgPositionsApi`, `OrgPosition`, `OrgPositionMembersOptions` | org.positions.list, get and members: the position catalog, where a position applies, and who holds it. |
| `GET /org/personnel/:personnelId/managers` | [20-org/manager-chain.ts](src/samples/20-org/manager-chain.ts) | `org.personnel.managerChain`, `org.departments.managers`, `OrgPersonnelChainOptions`, `OrgManagerOptions`, `OrgManagerChain`, `OrgManagerTier` | org.personnel.managerChain and departments.managers: approvers nearest first, plus the heads of the start department. |
| `POST /org/approval-check` | [20-org/approval-check.ts](src/samples/20-org/approval-check.ts) | `org.isManagerOf`, `org.isInDepartment`, `OrgIsManagerOfOptions`, `OrgIsInDepartmentOptions` | org.isManagerOf and org.isInDepartment: allow an approval for the owner's managers or a finance department. |

### Thông báo

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /notifications/send` | [21-notifications/send.ts](src/samples/21-notifications/send.ts) | `context.notifications`, `NotificationsApi`, `notifications.send`, `NotificationMessage`, `NotificationResult`, `NotificationContentType`, `NotificationDisplay` | notifications.send(message): notify people in their notification list, with an email copy per channel. |
| `POST /notifications/order-approval/:orderId` | [21-notifications/order-approval.ts](src/samples/21-notifications/order-approval.ts) | `notifications.send`, `NotificationLink`, `NotificationLinkTarget`, `NotificationSender`, `idempotencyKey` | notifications.send with sender, link and idempotencyKey: ask approvers to review an order exactly once. |
| `POST /notifications/categories` | [21-notifications/categories.ts](src/samples/21-notifications/categories.ts) | `notifications.send`, `NotificationMessage.categories`, `idempotencyKey` | notifications.send({ categories }): file a notification to the caller under category codes such as process or sales. |

### Email

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /email/senders` | [22-email/senders.ts](src/samples/22-email/senders.ts) | `context.email`, `EmailApi`, `email.senders`, `EmailSenderInfo`, `EmailSenderKind` | email.senders(): list the mailboxes the Project policy lets this execution send from. |
| `POST /email/send` | [22-email/send.ts](src/samples/22-email/send.ts) | `email.send`, `EmailMessage`, `EmailSender`, `EmailRecipient`, `EmailSendResult`, `EmailDelivery`, `PermissionDeniedError` | email.send(message): send an email from a granted Workspace or personal mailbox. |
| `POST /email/customers/:customerId` | [22-email/customer-email.ts](src/samples/22-email/customer-email.ts) | `email.send`, `EmailRecordLink`, `EmailAttachment`, `recordEmailFields`, `appendSignature` | email.send with record, recordEmailFields and attachments: email a customer and log it on the timeline. |

### Giới hạn thực thi

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /limits/usage` | [23-limits/usage.ts](src/samples/23-limits/usage.ts) | `limits`, `LimitsApi`, `LimitUsage`, `LimitCounter`, `ScriptContext.limits` | Read limits.usage() (capability calls, local calls, records read and written, time) before and after two calls. |
| `POST /limits/hand-off` | [23-limits/hand-off.ts](src/samples/23-limits/hand-off.ts) | `limits`, `LimitUsage.recordsRead`, `LimitCounter.remaining`, `RateLimitError.details.budget`, `jobs.enqueue` | Page through records while limits.usage() allows, then enqueue a job with the cursor; report a budget RateLimitError. |

### 28-formatting

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /formatting/format` | [28-formatting/format.ts](src/samples/28-formatting/format.ts) | `formatNumber`, `formatVnd`, `formatUsd`, `formatDate`, `VIETNAM_OFFSET_MINUTES`, `NumberLocale` | Format a number, VND, USD and a date in GMT+7 without Intl (?value=1234567.891&locale=vi\|en). |
| `GET /formatting/sort` | [28-formatting/sort.ts](src/samples/28-formatting/sort.ts) | `sortVietnamese`, `compareVietnamese` | Sort Vietnamese names with sortVietnamese and compareVietnamese instead of localeCompare. |
| `GET /formatting/time-zone` | [28-formatting/time-zones.ts](src/samples/28-formatting/time-zones.ts) | `TIME_ZONE_DATA_VERSION`, `isSupportedTimeZone`, `supportedTimeZones`, `timeZoneOffsetMinutes`, `toZonedParts`, `resolveZonedParts`, `fromZonedParts`, `formatInTimeZone`, `ZonedDisambiguation`, `ZonedPartsInput`, `ZonedParts`, `ZonedResolution`, `FromZonedPartsOptions` | Show an instant, a start of day and a wall-clock time in an IANA time zone without Intl (?zone=America/New_York&date=2026-03-08&time=02:30&disambiguation=compatible). |

### Route cho Custom Module Action

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /actions/manifests` | [24-actions/manifests.ts](src/samples/24-actions/manifests.ts) | `defineAction`, `ActionDefinition.config`, `ActionManifest`, `JsonSchema`, `actions export` | The actions export: every ActionDefinition.config (ActionManifest) with its input and output JSON Schema, or one with ?key=. |
| `GET /actions/schema-builder` | [24-actions/schema-builder.ts](src/samples/24-actions/schema-builder.ts) | `s`, `Schema`, `ObjectSchema`, `ObjectShape`, `InferSchema`, `JsonSchema`, `Schema.toJSON` | The s schema builder: JSON Schema of every node type, .optional() and .describe(), InferSchema, and format checks without pattern. |
| `GET /actions/score-customer/:customerId` | [24-actions/score-customer.ts](src/samples/24-actions/score-customer.ts) | `defineAction`, `ActionHandler`, `InferSchema`, `records.aggregate` | Share one function between a route and an action: score a customer over HTTP exactly as sample_score_customer does. |

### Process

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /processes/start` | [25-processes/start.ts](src/samples/25-processes/start.ts) | `context.processes`, `ProcessesApi`, `processes.start`, `ProcessStartOptions`, `ProcessStartResult`, `ProcessCompletion` | processes.start(processInfoId, { input, instanceName, idempotencyKey, onComplete }): start a Process; the outcome goes to a job. |
| `GET /processes/get/:instanceId` | [25-processes/get.ts](src/samples/25-processes/get.ts) | `processes.get`, `ProcessInstanceState` | processes.get(instanceId): state, startedAt and finishedAt of a Process instance this project started. |

### AI Agent

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `POST /agents/start` | [26-agents/start.ts](src/samples/26-agents/start.ts) | `context.agents`, `AgentsApi`, `agents.start`, `AgentStartOptions`, `AgentStartResult`, `AgentRecordReference`, `AgentResultCompletion`, `s.object` | agents.start(agentId, { instruction, variables, records, resultSchema, runAs, approvalPolicy, onResult }): run an AI Agent in the background. |
| `GET /agents/get/:runId` | [26-agents/get.ts](src/samples/26-agents/get.ts) | `agents.get`, `AgentRunState` | agents.get<TResult>(runId): status, text answer, structured result and error of an agent run this project started. |
| `POST /agents/deliver` | [26-agents/deliver.ts](src/samples/26-agents/deliver.ts) | `agents.start`, `AgentStartOptions.deliverTo`, `AgentDeliveryTarget`, `AgentResultCompletion`, `CogoverApiError` | agents.start(agentId, { instruction, deliverTo: { personnelId, conversation, title }, onResult }): let an AI Agent send a chat message to a personnel. |
| `GET /agents/delivery/:runId` | [26-agents/delivery.ts](src/samples/26-agents/delivery.ts) | `agents.get`, `AgentRunState.delivery`, `AgentDelivery` | agents.get(runId).delivery: whether the chat message of a deliverTo run was SENT, NOT_SENT, BLOCKED or FAILED, and in which conversation. |

### Nhóm route (router.route)

| Route | File | SDK API | Tóm tắt |
|---|---|---|---|
| `GET /route-groups/customers/:customerId` | [27-route-groups/customer.ts](src/samples/27-route-groups/customer.ts) | `router.route`, `createRouter`, `request.params`, `records.get` | router.route(prefix, childRouter): the child route `/` answers at the prefix, whose :customerId is in request.params. |
| `GET /route-groups/customers/:customerId/orders` | [27-route-groups/customer-orders.ts](src/samples/27-route-groups/customer-orders.ts) | `router.route`, `request.params`, `records.list`, `FilterCondition` | A route of the mounted router: list the orders of the customer named by the prefix parameter :customerId. |
| `GET /route-groups/customers/:customerId/orders/:orderId` | [27-route-groups/customer-order.ts](src/samples/27-route-groups/customer-order.ts) | `router.route`, `request.params`, `records.get`, `NotFoundError` | Prefix and route parameters together: read one order of the customer; 404 when it belongs to another customer. |

### Record trigger

| Key | Timing | Operation | File |
|---|---|---|---|
| `sample_order_validate_amounts` | beforeChange | create, update | [before-change-validate.ts](src/triggers/before-change-validate.ts) |
| `sample_order_compute_total` | beforeChange | create, update | [before-change-compute-total.ts](src/triggers/before-change-compute-total.ts) |
| `sample_order_block_delete_shipped` | beforeChange | delete | [before-change-block-delete.ts](src/triggers/before-change-block-delete.ts) |
| `sample_order_note_when_shipped` | afterChange | create, update | [after-change-note-when-shipped.ts](src/triggers/after-change-note-when-shipped.ts) |

### Background job

| Key | Lịch | File |
|---|---|---|
| `sample_recount_orders` | theo enqueue | [recount-orders.ts](src/jobs/recount-orders.ts) |
| `sample_cancel_stale_orders` | `0 2 * * *` (Asia/Ho_Chi_Minh) | [cancel-stale-orders.ts](src/jobs/cancel-stale-orders.ts) |
| `sample_process_completed` | theo enqueue | [process-completed.ts](src/jobs/process-completed.ts) |
| `sample_agent_result` | theo enqueue | [agent-result.ts](src/jobs/agent-result.ts) |
| `sample_agent_delivery` | theo enqueue | [agent-delivery.ts](src/jobs/agent-delivery.ts) |

### Custom Module Actions

| Key | Nhãn | Dùng ở | Effect | File |
|---|---|---|---|---|
| `sample_score_customer` | Sample: score customer | Process, AI Agent | read | [score-customer.ts](src/actions/score-customer.ts) |
| `sample_set_order_status` | Sample: set order status | Process, AI Agent | write | [set-order-status.ts](src/actions/set-order-status.ts) |

Tổng cộng: 106 route, 4 record trigger, 5 background job và 2 Custom Module Action.
<!-- catalog:end -->

## Đọc record

Từ `@cogover/sdk` 0.13.0, mọi lệnh `records.get`, `records.getMany` và `records.list` phải nêu các field
cần trả về, và kiểu kết quả thu hẹp theo đúng các field đó:

- `fields` là danh sách slug field, hoặc riêng chuỗi `"*"` (mọi field mà danh tính đang dùng và policy của
  Project được đọc). Đọc mà không truyền `fields` sẽ ném `ValidationError`:
  `fields is required: pass field slugs or "*" (@cogover/sdk 0.13.0+)`. Version đã publish bằng SDK cũ mà
  đọc không có `fields` cũng lỗi như vậy trên Cogover: sửa code rồi publish lại.
- Field lookup trả về `{ id, name: "", objectSlug }` và `system.createdBy.name` là `""`, trừ khi lệnh đọc
  đặt `expandLookups`: `true` để mở rộng mọi lookup trong `fields`, hoặc `{ customer: ["tier"] }` để đọc
  các field được chọn của record liên kết (`GET /records/expand-lookups`, `GET /records/expand-lookups/fields`).
- Để đếm hoặc cộng dồn record, dùng `records.aggregate` thay vì duyệt từng trang `records.list`
  (`GET /records/aggregate`, `GET /records/aggregate/by-customer`). `groupBy` nhận field choice, boolean,
  lookup, số và ngày. Client của `data.asUser()` không group được và chỉ tính `count` trên `id` cùng `count`,
  `sum`, `avg`, `min`, `max` trên field số (`GET /identity/as-user/:personnelId/aggregate`).

## Chạy record trigger trên local server

Cogover chỉ chạy trigger cho version đã publish và đang active. Trên local, runner của starter chạy
một trigger với record thật được đọc qua Development Session:

```bash
curl -s "http://127.0.0.1:3100/__cogover/triggers"
curl -s -X POST "http://127.0.0.1:3100/__cogover/triggers/sample_order_compute_total" \
  -H "Content-Type: application/json" \
  --data '{"operation":"update","recordId":"<id của sample_order>","changes":{"subtotal":1000,"discount":100}}'
```

Response cho thấy `changes` và `errors` mà mỗi trigger tạo ra. Khi thử trigger before-change, khởi
chạy session bằng `cogover-dev run --allow-writes=false` để một lệnh ghi trong handler cũng thất bại
trên local như trên Cogover. Trigger after-change ghi ghi chú và push refresh nên cần session cho
phép ghi.

## Background job, secret và inbound webhook

Ba nhóm này khai báo trong code nhưng được cấu hình trên Cogover, nên khi thiếu cấu hình các sample
trả về object `r`/`msg` giải thích thay vì lỗi:

- **Job** (`src/jobs/`, `POST /jobs/enqueue`, `POST /jobs/enqueue-delayed`): Cogover chỉ nhận
  enqueue cho job key mà version đang active khai báo, và local server không chạy job. Publish và
  activate project này, rồi enqueue từ route hoặc bằng CLI và theo dõi run:

  ```bash
  cogover-dev jobs enqueue sample_recount_orders
  cogover-dev jobs runs
  cogover-dev jobs schedules
  ```

  Job enqueue lưu kết quả tại `GET /state/get/order-count`.
- **Secret** (`GET /secrets/get/:name`, `POST /crypto/hmac` với `secret`, `GET /fetch/credential`):
  tạo một secret đọc được và một credential cho project, rồi đọc hoặc dùng chúng:

  ```bash
  cogover-dev secrets set sample_erp_token
  cogover-dev secrets set sample_webhook_secret
  cogover-dev secrets set sample_httpbin --kind bearer --allowed-host httpbin.org
  ```

  Các sample mã hoá và chữ ký (`/crypto/aes/*`, `/crypto/rsa/*`, `/crypto/sign`,
  `/crypto/verify-public-key`, `/crypto/jwt/verify`) giữ key trong secret. Tạo key thử nghiệm bằng
  OpenSSL, lưu file PEM thành secret rồi xoá các file local:

  ```bash
  openssl rand -base64 32 | cogover-dev secrets set sample_aes_key --value-stdin
  openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out sample-rsa.pem
  openssl pkey -in sample-rsa.pem -pubout -out sample-rsa.pub.pem
  cogover-dev secrets set sample_rsa_private_key --value-file sample-rsa.pem
  cogover-dev secrets set sample_rsa_public_key --value-file sample-rsa.pub.pem
  openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out sample-ec.pem
  openssl pkey -in sample-ec.pem -pubout -out sample-ec.pub.pem
  cogover-dev secrets set sample_signing_key --value-file sample-ec.pem
  cogover-dev secrets set sample_signing_public_key --value-file sample-ec.pub.pem
  rm sample-rsa.pem sample-rsa.pub.pem sample-ec.pem sample-ec.pub.pem
  ```

  Development Session local chỉ dùng được secret khi quản trị viên cho phép; nếu không, sample trả
  về reason `SECRETS_NOT_ALLOWED` (hoặc `FETCH_BLOCKED` với credential).
- **Inbound webhook** (`POST /hooks/ping`, `POST /hooks/order-events`): tạo inbound access rồi gọi
  URL webhook được in ra kèm inbound key. Gọi qua URL project thường hoặc local server thì danh tính
  là user và cả hai route chủ động trả 403.

  ```bash
  cogover-dev inbound create ping
  curl -s -X POST "https://<workspace>/api/v1/ts-projects/<slug>/hooks/<inboundId>/ping" \
    -H "X-Cogover-Inbound-Key: <inbound key>" -H "Content-Type: application/json" --data '{"hello":"webhook"}'
  ```

Băm, HMAC với key tường minh và giá trị ngẫu nhiên của `crypto` chạy được ở mọi ngữ cảnh, kể cả
local server. Mã hoá AES cũng chạy được mà không cần secret khi request truyền `key`; giải mã thất
bại trả về `r: 1011` với code `DECRYPTION_FAILED`.

## Thông báo và email

Cả hai đều tới người thật, vì vậy hãy chạy trên Workspace thử nghiệm và trong Development Session
cho phép ghi. Session chỉ đọc và before-change trigger từ chối cả hai; `GET /email/senders` chỉ đọc
nên chạy được ở mọi nơi.

- **Thông báo** (`POST /notifications/send`, `POST /notifications/order-approval/:orderId`): Workspace
  cần có notification channel. Truyền record ID của một channel vào `channel` để channel quyết định
  kênh giao (in-app, web push, mobile push, bản email); không truyền thì bật tất cả. Nhân sự chưa có
  tài khoản người dùng được trả về trong `skippedPersonnelIds`.
- **Danh mục thông báo** (`POST /notifications/categories`, SDK 0.17.0): `categories` xếp thông báo vào
  tối đa 10 danh mục, để người nhận lọc danh sách thông báo. Truyền `code` của danh mục như `process`,
  `sales`, `system` (giống nhau ở mọi Workspace) hoặc record ID của danh mục. Mục không trỏ tới danh mục
  đang hoạt động bị bỏ qua; không còn mục nào hợp lệ thì thông báo vào `system`, còn không truyền
  `categories` thì Workspace tự gán. Danh mục không đổi cách giao. Route chỉ gửi cho chính người gọi,
  không kèm bản email, và tạo `idempotencyKey` từ người gọi và danh sách danh mục, nên cùng một danh sách
  chỉ gửi một lần trong 7 ngày trừ khi body truyền key khác.
- **Email** (`GET /email/senders`, `POST /email/send`, `POST /email/customers/:customerId`): thêm các
  hộp thư vào mục `email` của identity policy của Project và duyệt cho version:

  ```json
  "email": { "workspaceMailboxIds": ["<mailboxId>"], "allowActorMailbox": true }
  ```

  `POST /email/send` gửi thẳng từ hộp thư. `POST /email/customers/:customerId` gửi tới field `email`
  của customer, ghi email lên timeline của customer và đính kèm file của một order (`orderId`). Thành
  công nghĩa là Cogover đã nhận email; lỗi gửi xảy ra sau đó không được báo lại cho script. Cả hai
  route email và thông báo xin duyệt đều dùng `idempotencyKey`, nên gọi lại không gửi hai lần.

## Custom Module Action, Process và AI Agent

`src/actions/` khai báo hai action trong named export `actions` của `src/main.ts`. Khi một version
active, Process Builder hiển thị chúng dưới dạng node **Custom Module Action**, còn AI Agent Builder
hiển thị chúng là tool thuộc nhóm **Custom Module**:

- `sample_score_customer` (`effect: "read"`) chấm điểm customer theo hạng và các order, trả về hạng
  A, B hoặc C kèm lý do. `GET /actions/score-customer/:customerId` chạy đúng hàm đó qua HTTP, nên có
  thể thử logic trên local và bằng `curl`.
- `sample_set_order_status` (`effect: "write"`) chuyển order từ new sang confirmed hoặc cancelled, hoặc
  từ confirmed sang shipped hoặc cancelled, và thêm lý do vào ghi chú. Khi AI Agent gọi, action chỉ đổi
  những order mà người đang chat với agent đọc được qua `data.asUser`, nên identity policy phải cho phép
  `asUser` trên `sample_order`. Tool của agent cho action ghi mặc định cần một người duyệt.

`GET /actions/manifests` trả về những gì hai builder đọc (nhãn, mô tả, JSON Schema) và
`GET /actions/schema-builder` trả về JSON Schema của mọi builder trong `s`. Local server không chạy
action. Node Process chạy action không có user (SYSTEM) còn cần `allowInternalSystem: true` trong
identity policy.

`POST /processes/start` và `POST /agents/start` cần mục `processes` và `agents` trong identity policy
của Project, được quản trị viên Workspace duyệt; thiếu các mục này thì route trả về `r: 1003` với
reason `PROCESSES_NOT_ALLOWED` hoặc `AGENTS_NOT_ALLOWED`:

```json
"processes": { "processes": { "mode": "ONLY", "processInfoIds": ["<processInfoId>"] }, "allowSystem": false },
"agents": { "agents": { "mode": "ONLY", "agentIds": ["<agentId>"] }, "allowSystem": false, "maxRunsPerDay": 200, "allowAutoApprove": false }
```

- `processInfoId` là ID của một Process dạng Normal flow. Route gửi `{ "order_id": "<orderId>" }` làm
  input của Process, trừ khi body có `input` với tên các biến input của Process của bạn. Khi instance
  kết thúc, job `sample_process_completed` lưu kết quả tại `GET /state/get/last-process-outcome` và
  thêm ghi chú vào order; job xác nhận order đang new khi biến output `approved` của Process là `true`.
- `agentId` là ID của một AI Agent. Lượt chạy đọc customer và phải trả lời theo result schema
  `customerAdviceSchema` trong `src/jobs/agent-result.ts`; job `sample_agent_result` lưu kết quả tại
  `GET /state/get/last-agent-result` và thêm lời khuyên vào ghi chú của customer.
- Trong Development Session lệnh start cũng chạy thật, và session phải cho phép ghi, nhưng session từ
  chối `onComplete` và `onResult` (`r: 1014`): gửi `"onComplete": false` hoặc `"onResult": false` rồi
  theo dõi bằng `GET /processes/get/:instanceId` hoặc `GET /agents/get/:runId`. Truyền `idempotencyKey`
  để lần gọi lặp lại trả về instance hoặc lượt chạy đầu tiên với `duplicate: true`.

`POST /agents/deliver` (SDK 0.16.0) khởi chạy một lượt chạy có `deliverTo`, cho phép agent gửi tin nhắn
chat cho một nhân sự; tin nhắn đến AI chat của agent với nhân sự đó:

- Body nhận `agentId` và, không bắt buộc, `personnelId` (bỏ trống thì là người gọi, nên chạy thử
  sample là nhắn cho chính bạn), `conversation` (`"new"` là mặc định, hoặc `"latest"` để nối tiếp hội
  thoại gần nhất của agent với người nhận), `title` (tên hội thoại mà lượt chạy mở) và `topic` (điều
  agent cần nói với người nhận). Agent tự viết tin nhắn và có thể quyết định không gửi.
- `GET /agents/delivery/:runId` đọc `delivery` của lượt chạy: `status` là `SENT`, `NOT_SENT`, `BLOCKED`
  hoặc `FAILED`, kèm `errorCode`, `chatSessionId`, `conversationId` và `newConversation`. Giá trị là
  `null` với lượt chạy không có `deliverTo` và có thể là `null` khi lượt chạy còn đang diễn ra. Job
  `sample_agent_delivery` nhận cùng giá trị trong `agentRun.delivery` và lưu tại
  `GET /state/get/last-agent-delivery`.
- Người nhận phải là nhân sự của Workspace, được dùng agent và có seat AI Agent. Nếu không, lệnh start
  bị từ chối và route trả về `r: 1016` với code `RECIPIENT_NOT_FOUND`, `RECIPIENT_ACCESS_DENIED` hoặc
  `RECIPIENT_AI_SEAT_REQUIRED` (`r: 1017` với `DELIVERY_UNAVAILABLE` khi tạm thời chưa kiểm tra được
  người nhận); không có lượt chạy nào được tạo và không có gì được gửi. Identity policy không cần khai
  báo gì cho người nhận.
- Tin nhắn là thật, kể cả trong Development Session, và Cogover giới hạn số tin một agent được gửi cho
  một nhân sự trong một lượt chạy và trong một ngày. Hãy đưa người nhận vào `idempotencyKey`: key lặp
  lại trả về lượt chạy đầu tiên kể cả khi `deliverTo` khác.

## Nhóm route

Mỗi nhóm sample là một router riêng (xem [Giữ module nạp nhanh](#giữ-module-nạp-nhanh)). Nhóm
`27-route-groups` minh hoạ prefix có tham số: `src/routers/route-groups.ts` đăng ký ba route, hàm xử lý là
các sample trong `src/samples/27-route-groups/`, và `src/main.ts` gắn router này bằng:

```typescript
router.route("/route-groups/customers/:customerId", routeGroupsRoutes);
```

| Route của `routeGroupsRoutes` | Trả lời tại |
|---|---|
| `GET /` | `GET /route-groups/customers/:customerId` |
| `GET /orders` | `GET /route-groups/customers/:customerId/orders` |
| `GET /orders/:orderId` | `GET /route-groups/customers/:customerId/orders/:orderId` |

- Route `/` của router con trả lời ngay tại prefix. `request.params` chứa cả tham số của prefix lẫn
  tham số của route, còn `request.path` là đường dẫn đầy đủ.
- Route được gắn là route bình thường: cùng `data`, danh tính, quyền và giới hạn như route đăng ký
  trên router chính. Route được so khớp như thể được đăng ký đúng tại chỗ gọi `route()`; route trùng
  hoặc nhập nhằng giữa các router ném `ValidationError` khi dựng handler.

**Điều kiện:** `router.route()` cần `@cogover/sdk` từ 0.18.0 **và** Workspace có Runtime hỗ trợ tính năng
này. Workspace build project bằng SDK của chính Runtime của nó, nên publish project này lên Workspace
chưa hỗ trợ `router.route()` sẽ thất bại.

## Giữ module nạp nhanh

Trên runtime trước, mỗi lần thực thi đều nạp code của module; Runtime V2 chỉ nạp một lần khi version được
chuẩn bị. Khi publish một version, Cogover dựng thêm các module nhỏ gọi
là phần (part), mỗi phần chỉ chứa code mà một trigger, job, action hay một nhóm route cần, và đo thời gian
nạp. Bố cục của repository này theo đúng mục "Keep the module fast to load" của
[hướng dẫn sử dụng @cogover/sdk](https://www.npmjs.com/package/@cogover/sdk) (cũng có trong
`node_modules/@cogover/sdk/docs/en/usage-guide.md`), nên mọi điểm vào đều có phần:

- Mỗi trigger, job và action được định nghĩa và export từ file riêng (`src/triggers/`, `src/jobs/`,
  `src/actions/`); `src/triggers/index.ts`, `src/jobs/index.ts` và `src/actions/index.ts` chỉ liệt kê.
- Mỗi nhóm sample có một file router `src/routers/<nhóm>.ts` chỉ gồm `createRouter()` và các dòng đăng
  ký route. Hàm xử lý vẫn nằm trong file sample, được export theo tên cạnh mục catalog dạng dữ liệu thuần.
- `src/main.ts` chỉ import, export lại `triggers`, `jobs`, `actions` và gắn router của từng nhóm bằng các
  dòng `router.route(prefix, areaRouter)` viết tường minh. Catalog `GET /` cũng là một router riêng
  (`src/routers/catalog.ts`); chỉ nó import `src/samples/index.ts`, danh sách mọi sample.
- Không file nào chạy code lúc nạp tác động ra ngoài file: không đăng ký vào đối tượng dùng chung, không
  `Date.now()`, không sửa global. Danh sách trigger, job, action của catalog được tính trong handler của
  catalog, không phải lúc nạp file.

`cogover-dev publish` (Dev CLI từ 0.22.0, trên Workspace hỗ trợ) in Load profile của version mới. Đây là
profile của chính repository này trên một Workspace thử nghiệm, không khai báo:

```text
Load profile (measured at publish, warning threshold 1000 ms):
  Merged bundle: 359.3 KiB, cold load 217 ms
  Shared SDK: 182.4 KiB, cold load 60 ms
  Parts: 39; entry points with a part: triggers 4/4, jobs 5/5, actions 2/2, routes 104/104
  Runs on: merged bundle (entryPointParts not declared)
    To run on the parts above, first read "Keep the module fast to load" in the @cogover/sdk usage guide: code that runs while a module loads must not
    change anything outside that module. Then set "entryPointParts": true in cogover.json, or publish
    with --parts (it takes effect where the platform runs entry points on parts).
  Slowest parts (cold load without the SDK):
    22 ms  src/routers/catalog.ts (74.5 KiB; 1 route)
    11 ms  src/routers/actions.ts (12.8 KiB; 3 routes)
    10 ms  src/routers/router.ts (3.3 KiB; 6 routes)
```

- `Merged bundle` và `Shared SDK`: kích thước và thời gian nạp nguội của module đầy đủ và của SDK mà mọi
  phần nạp trước. Thời gian dao động giữa các lần đo; chỉ so các số trong cùng một profile.
- `Parts` và `entry points with a part`: ở đây mọi trigger, job, action và route (103 sample và `GET /`)
  đều có phần. Điểm vào không có phần được liệt kê ở `Entry points without a part` kèm lý do, còn file
  chạy code tác động ra ngoài lúc nạp được liệt kê ở `Modules in every part`; repository này không có cả
  hai.
- `Runs on`: version đang chạy bằng gì. Không khai báo thì theo mặc định của nền tảng, hiện là module
  đầy đủ.

Điểm vào chỉ chạy bằng phần khi project khai báo đã tuân các quy tắc của hướng dẫn đó:
`"entryPointParts": true` trong `cogover.json`, hoặc `cogover-dev publish --parts` cho một lần publish. Cần
Dev CLI từ 0.22.0 và Workspace hỗ trợ. Nên khai báo khi profile cho thấy lợi ích thật, ví dụ có cảnh báo
`LOAD_TIME_HIGH` của module đầy đủ, hoặc module đầy đủ nạp chậm hơn SDK dùng chung cộng phần của điểm vào
cần nhanh (trigger before-change, nếu không có thì route) từ khoảng 200 ms. Ở đây lợi ích khoảng
217 − (60 + 5) ≈ 150 ms với trigger before-change chậm nhất, nên `cogover.example.json` không khai báo.
Đọc mục "Keep the module fast to load" của hướng dẫn trước khi khai báo: khai báo nghĩa là bạn xác nhận
không code nào thay đổi gì bên ngoài file của nó lúc nạp.

## Entry point một endpoint

`src/entries/define-script.ts` minh họa `defineScript`, kiểu entry point cho project chỉ có một
endpoint. Chạy nó thay cho router:

```bash
COGOVER_LOCAL_PORT=3100 cogover-dev run --profile <project-slug> -- \
  node --import tsx local/cli.ts --entry ./src/entries/define-script.ts
curl -s -X POST "$BASE" -H "Content-Type: application/json" --data '{"name":"Ada"}'
```

## Publish và activate

```bash
npm run build
cogover-dev publish
cogover-dev activate <version-id>
```

Đọc kỹ trước khi publish lên Workspace có dữ liệu thật: các sample ghi sẽ tạo, sửa và xóa record
của Object demo, `identity/as-system` đọc mà không áp quyền record của người gọi, các sample push,
thông báo và email tới người thật, các trigger chạy cho mọi lần ghi vào `sample_order`, và job theo
lịch hủy các `sample_order` cũ mỗi đêm trong lúc version còn active. Hai action hiện trong Process
Builder và AI Agent Builder với mọi thành viên của Workspace, các sample Process và AI Agent tạo
instance và lượt chạy thật, còn `POST /agents/deliver` khiến AI Agent gửi tin nhắn chat thật cho một nhân
sự. Hãy publish lên Workspace thử nghiệm, hoặc bỏ những sample không muốn khỏi router của nhóm
(`src/routers/<nhóm>.ts`) và `src/samples/index.ts`, bỏ trigger, job, action khỏi `src/triggers/index.ts`,
`src/jobs/index.ts` và `src/actions/index.ts`.

## Cập nhật theo mỗi bản phát hành SDK

Sau mỗi bản phát hành `@cogover/sdk`, repository này được cập nhật theo các bước:

1. `npm install @cogover/sdk@<version>` và commit lockfile.
2. Thêm sample cho mỗi export hoặc behavior mới: mục catalog và handler đặt tên trong
   `src/samples/<nhóm>/<tên>.ts`, route trong `src/routers/<nhóm>.ts` (nhóm mới cần thêm dòng
   `router.route(...)` trong `src/main.ts`) và mục trong `src/samples/index.ts`. Sửa các sample bị ảnh
   hưởng bởi thay đổi không tương thích.
3. `npm run check` chạy type checker, test và kiểm tra coverage; bước coverage liệt kê mọi export
   của SDK đang cài mà chưa có sample nào nhắc tới.
4. `npm run catalog -- --write` làm mới bảng sample trong `README.md` và `README.vi.md`.

## Kiểm thử

```bash
npm test
```

`local/samples.test.ts` khởi chạy local server không cần Development Session và kiểm tra catalog
cùng mọi sample không cần capability của Cogover (router, response, invocation, ánh xạ lỗi, helper
tương thích, manifest và schema của action). File này cũng chạy các sample đọc record (`fields`,
`expandLookups`, `records.aggregate`, `asUser`), hai action và các sample Process, AI Agent với một
capability bridge giả lập: test kiểm tra request mà SDK gửi đi, không kiểm tra câu trả lời của Cogover. Các test còn lại thuộc bộ công cụ local của starter.

## Cấu trúc project

```text
.
├── cogover.example.json
├── local/                    # HTTP runner và trigger runner local (từ starter)
│   └── samples.test.ts       # test của catalog và các sample không cần session
├── scripts/
│   ├── check-coverage.mjs    # mọi export của SDK phải được một sample nhắc tới
│   └── print-catalog.ts      # sinh bảng README từ catalog
├── setup/
│   ├── objects.md            # mô tả từng field của hai Object demo
│   └── sdk-sample-objects.xlsx
└── src/
    ├── main.ts               # import, export lại triggers/jobs/actions, gắn router của các nhóm
    ├── catalog.ts            # GET /: handler của catalog
    ├── sample.ts             # kiểu SampleInfo (mục catalog) và SampleHandler
    ├── workspace.d.ts        # khai báo kiểu của Object demo
    ├── actions/              # defineAction(), mỗi action một file; index.ts liệt kê
    ├── entries/define-script.ts
    ├── jobs/                 # defineJob(), mỗi job một file; index.ts liệt kê
    ├── routers/<nhóm>.ts     # chỉ createRouter() và các dòng đăng ký route, mỗi nhóm một file
    ├── samples/<nhóm>/<tên>.ts  # mục catalog và handler đặt tên của một route
    ├── samples/index.ts      # mọi mục catalog, chỉ catalog import
    └── triggers/             # defineTrigger(), mỗi trigger một file; index.ts liệt kê
```

## Giấy phép

MIT
