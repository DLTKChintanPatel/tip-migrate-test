import { WritableSignal } from '@angular/core';

/**
 * TODO: After all relation tab domains are migrated to signals, remove union type and make signal-only:
 * - Change `boolean | WritableSignal<boolean>` → `WritableSignal<boolean>`
 * This will eliminate the need for getValue() helper in GenericRelationTabUtils.
 */
export interface RelationTabDomainInterface {
    relationDataEdited: boolean | WritableSignal<boolean>;
}