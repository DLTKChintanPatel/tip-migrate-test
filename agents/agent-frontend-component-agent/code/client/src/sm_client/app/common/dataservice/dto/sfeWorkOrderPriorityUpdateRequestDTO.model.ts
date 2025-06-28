import { SfeWorkOrderPriority } from "../domain/sfeWorkOrderPriority.model";


export interface SfeWorkOrderPriorityUpdateRequestDTO {
     sfeWorkOrderPriority?: SfeWorkOrderPriority;
     newRecord?: boolean;
     reactivating?: boolean;
}