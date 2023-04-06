// import { Injectable } from "@angular/core";
// import { map } from "rxjs/operators";
// import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// import { SFEOperationNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEOperationNotesRequestDTO.model";
// import { SFEUpdateOperationNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEUpdateOperationNotesRequestDTO.model";
//
// @Injectable({
//     providedIn: "root"
// })
// export class SfeOperationNotesService {
//     constructor(private angularDataService: AngularDataService) {
//
//     }
//
//     getOperationNotes(request: SFEOperationNotesRequestDTO){
//         return this.angularDataService.getOperationNotes(request).pipe(map(response => response.body));
//     }
//
//     updateOperationNotes(request: SFEUpdateOperationNotesRequestDTO){
//         return this.angularDataService.updateOperationNotes(request).pipe(map(response => response.body));
//     }
// }