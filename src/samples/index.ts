import type { SampleInfo } from "../sample.js";

import routerHello from "./01-router/hello.js";
import routerPathParams from "./01-router/path-params.js";
import routerQuery from "./01-router/query.js";
import routerHeaders from "./01-router/headers.js";
import routerBody from "./01-router/body.js";
import routerInputVsBody from "./01-router/input-vs-body.js";

import responseJsonStatus from "./02-response/json-status.js";
import responseText from "./02-response/text.js";
import responseBytes from "./02-response/bytes.js";
import responseEmpty from "./02-response/empty.js";
import responseRedirect from "./02-response/redirect.js";

import invocationSnapshot from "./03-invocation/invocation.js";
import invocationRoleCheck from "./03-invocation/role-check.js";

import recordsGet from "./04-records-read/get.js";
import recordsGetMany from "./04-records-read/get-many.js";
import recordsList from "./04-records-read/list.js";
import recordsListPaging from "./04-records-read/list-paging.js";
import recordsFieldsAll from "./04-records-read/fields-all.js";
import recordsExpandLookups from "./04-records-read/expand-lookups.js";
import recordsExpandLookupsFields from "./04-records-read/expand-lookups-fields.js";
import recordsAggregate from "./04-records-read/aggregate.js";
import recordsAggregateGroup from "./04-records-read/aggregate-group.js";

import recordsCreate from "./05-records-write/create.js";
import recordsUpdate from "./05-records-write/update.js";
import recordsBatchInsert from "./05-records-write/batch-insert.js";
import recordsBatchUpdate from "./05-records-write/batch-update.js";
import recordsUpsert from "./05-records-write/upsert.js";
import recordsDeleteMany from "./05-records-write/delete-many.js";
import recordsLookupReference from "./05-records-write/lookup-reference.js";
import recordsFieldValues from "./05-records-write/field-values.js";
import recordsParallelWrites from "./05-records-write/parallel-writes.js";

import filtersOperators from "./06-filters/operators.js";
import filtersAndOr from "./06-filters/and-or.js";
import filtersSort from "./06-filters/sort.js";
import filtersSystemFields from "./06-filters/system-fields.js";
import filtersRawExpression from "./06-filters/raw-expression.js";

import identityAsUser from "./07-identity/as-user.js";
import identityAsUserAggregate from "./07-identity/as-user-aggregate.js";
import identityAsSystem from "./07-identity/as-system.js";

import stateGet from "./08-state/get.js";
import stateSet from "./08-state/set.js";
import stateDelete from "./08-state/delete.js";
import stateCounter from "./08-state/counter.js";

import locksWithLock from "./09-locks/with-lock.js";
import locksAcquireRelease from "./09-locks/acquire-release.js";

import fetchGetJson from "./10-fetch/get-json.js";
import fetchPostJson from "./10-fetch/post-json.js";
import fetchErrorHandling from "./10-fetch/error-handling.js";
import fetchCredential from "./10-fetch/credential.js";

import schemaObjectMetadata from "./11-schema/object-metadata.js";

import loggingLevels from "./12-logging/levels.js";

import errorsCatchApiError from "./13-errors/catch-api-error.js";
import errorsNotFound from "./13-errors/not-found.js";
import errorsValidation from "./13-errors/validation.js";
import errorsMapping from "./13-errors/error-mapping.js";

import pushRefreshRecords from "./14-push/refresh-records.js";
import pushToast from "./14-push/toast.js";
import pushMessage from "./14-push/message.js";

import legacyCreateGreeting from "./15-legacy/create-greeting.js";

import jobsEnqueue from "./16-jobs/enqueue.js";
import jobsEnqueueDelayed from "./16-jobs/enqueue-delayed.js";

import secretsGet from "./17-secrets/get.js";

import cryptoSha256 from "./18-crypto/sha256.js";
import cryptoHmac from "./18-crypto/hmac.js";
import cryptoVerifySignature from "./18-crypto/verify-signature.js";
import cryptoTimingSafeEqual from "./18-crypto/timing-safe-equal.js";
import cryptoRandom from "./18-crypto/random.js";
import cryptoAesEncrypt from "./18-crypto/aes-encrypt.js";
import cryptoAesDecrypt from "./18-crypto/aes-decrypt.js";
import cryptoRsaEncrypt from "./18-crypto/rsa-encrypt.js";
import cryptoRsaDecrypt from "./18-crypto/rsa-decrypt.js";
import cryptoSign from "./18-crypto/sign.js";
import cryptoVerifyPublicKey from "./18-crypto/verify-public-key.js";
import cryptoJwtVerify from "./18-crypto/jwt-verify.js";

import inboundHooksPing from "./19-inbound/hooks-ping.js";
import inboundHooksOrderEvents from "./19-inbound/hooks-order-events.js";

import orgMe from "./20-org/me.js";
import orgPersonnelMany from "./20-org/personnel-many.js";
import orgDepartmentTree from "./20-org/department-tree.js";
import orgDepartmentMembers from "./20-org/department-members.js";
import orgPositions from "./20-org/positions.js";
import orgManagerChain from "./20-org/manager-chain.js";
import orgApprovalCheck from "./20-org/approval-check.js";

import notificationsSend from "./21-notifications/send.js";
import notificationsOrderApproval from "./21-notifications/order-approval.js";
import notificationsCategories from "./21-notifications/categories.js";

import emailSenders from "./22-email/senders.js";
import emailSend from "./22-email/send.js";
import emailCustomerEmail from "./22-email/customer-email.js";

import limitsUsage from "./23-limits/usage.js";
import limitsHandOff from "./23-limits/hand-off.js";
import formattingFormat from "./28-formatting/format.js";
import formattingSort from "./28-formatting/sort.js";
import formattingTimeZones from "./28-formatting/time-zones.js";

import actionsManifests from "./24-actions/manifests.js";
import actionsSchemaBuilder from "./24-actions/schema-builder.js";
import actionsScoreCustomer from "./24-actions/score-customer.js";

import processesStart from "./25-processes/start.js";
import processesGet from "./25-processes/get.js";

import agentsStart from "./26-agents/start.js";
import agentsGet from "./26-agents/get.js";
import agentsDeliver from "./26-agents/deliver.js";
import agentsDelivery from "./26-agents/delivery.js";

import routeGroupsCustomer from "./27-route-groups/customer.js";
import routeGroupsCustomerOrders from "./27-route-groups/customer-orders.js";
import routeGroupsCustomerOrder from "./27-route-groups/customer-order.js";

/**
 * Every sample, in catalog order, for the catalog route (`src/catalog.ts`), the README tables and the tests. The list
 * is static on purpose: the Cogover compiler does not allow dynamic imports, so a new sample is added here by hand,
 * and its route in the router of its area (`src/routers/<area>.ts`). Only the catalog route imports this file, so
 * the part of every other entry point stays small.
 */
export const samples: readonly SampleInfo[] = [
    routerHello,
    routerPathParams,
    routerQuery,
    routerHeaders,
    routerBody,
    routerInputVsBody,

    responseJsonStatus,
    responseText,
    responseBytes,
    responseEmpty,
    responseRedirect,

    invocationSnapshot,
    invocationRoleCheck,

    recordsGet,
    recordsGetMany,
    recordsList,
    recordsListPaging,
    recordsFieldsAll,
    recordsExpandLookups,
    recordsExpandLookupsFields,
    recordsAggregate,
    recordsAggregateGroup,

    recordsCreate,
    recordsUpdate,
    recordsBatchInsert,
    recordsBatchUpdate,
    recordsUpsert,
    recordsDeleteMany,
    recordsLookupReference,
    recordsFieldValues,
    recordsParallelWrites,

    filtersOperators,
    filtersAndOr,
    filtersSort,
    filtersSystemFields,
    filtersRawExpression,

    identityAsUser,
    identityAsUserAggregate,
    identityAsSystem,

    stateGet,
    stateSet,
    stateDelete,
    stateCounter,

    locksWithLock,
    locksAcquireRelease,

    fetchGetJson,
    fetchPostJson,
    fetchErrorHandling,
    fetchCredential,

    schemaObjectMetadata,

    loggingLevels,

    errorsCatchApiError,
    errorsNotFound,
    errorsValidation,
    errorsMapping,

    pushRefreshRecords,
    pushToast,
    pushMessage,

    legacyCreateGreeting,

    jobsEnqueue,
    jobsEnqueueDelayed,

    secretsGet,

    cryptoSha256,
    cryptoHmac,
    cryptoVerifySignature,
    cryptoTimingSafeEqual,
    cryptoRandom,
    cryptoAesEncrypt,
    cryptoAesDecrypt,
    cryptoRsaEncrypt,
    cryptoRsaDecrypt,
    cryptoSign,
    cryptoVerifyPublicKey,
    cryptoJwtVerify,

    inboundHooksPing,
    inboundHooksOrderEvents,

    orgMe,
    orgPersonnelMany,
    orgDepartmentTree,
    orgDepartmentMembers,
    orgPositions,
    orgManagerChain,
    orgApprovalCheck,

    notificationsSend,
    notificationsOrderApproval,
    notificationsCategories,

    emailSenders,
    emailSend,
    emailCustomerEmail,

    limitsUsage,
    limitsHandOff,

    formattingFormat,
    formattingSort,
    formattingTimeZones,

    actionsManifests,
    actionsSchemaBuilder,
    actionsScoreCustomer,

    processesStart,
    processesGet,

    agentsStart,
    agentsGet,
    agentsDeliver,
    agentsDelivery,

    routeGroupsCustomer,
    routeGroupsCustomerOrders,
    routeGroupsCustomerOrder,
];
