// 'use strict';
// import { Injectable } from '@angular/core';
// import { map } from 'rxjs/operators';
// import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
// import { AmTypeToCaTypeListRequestDTO } from './../../../../common/dataservice/dto/amTypeToCaTypeListRequestDTO.model';
// import { CaTypeRequestDTO } from './../../../../common/dataservice/dto/caTypeRequestDTO.model';
// import { UpdateAmTypeToCaTypeRequestDTO } from './../../../../common/dataservice/dto/updateAmTypeToCaTypeRequestDTO.model';

// @Injectable({
//     providedIn: 'root',
// })
// export class AmTypeCATypeRelationService {
//     constructor(private angularDataService: AngularDataService) {
//     }

//     getAmTypeToCaTypeList(params: AmTypeToCaTypeListRequestDTO) {
//         return this.angularDataService.getAmTypeToCaTypeList(params).pipe(
//             map(response => response.body)
//         );
//     }

//     getCATypeList(params: CaTypeRequestDTO) {
//         return this.angularDataService.getCaTypeCurrentList(params).pipe(
//             map(response => response.body)
//         );
//     }

//     saveAmTypeToCaTypeRel(params: UpdateAmTypeToCaTypeRequestDTO) {
//         return this.angularDataService.updateAmTypeToCaType(params).pipe(
//             map(response => response.body)
//         );
//     }

//     getGridColumns(self): TipGridColumn[] { 
//         let lang = self.vari[0];
//         let columns: Array<TipGridColumn> = [
//             {
// 				"id":	'amTypeCATypeRelationGrid1',
//                 alignment: 'center',
//                 dataField: 'caType',
//                 caption:   lang["CA_TYPE"],
//                 lookup:    {
//                     dataSource: (options) => {
//                         let dataSourceConfiguration = {
//                             store: self.caTypeList
//                         };
//                         return dataSourceConfiguration;
//                     },
//                     "valueExpr":   'type',
//                     "displayExpr": 'type'
//                 }
//             },
//             {
//                 alignment:    'center',
//                 dataField:    'description',
//                 allowEditing: false,
//                 caption:      lang["DESCRIPTION"]
//             },
//             {
//                 alignment:    'center',
//                 dataField:    'businessUnit',
//                 allowEditing: false,
//                 caption:      lang["BUSINESS_UNIT"]
//             },
//             {
//                 alignment:    'center',
//                 dataField:    'origBusinessUnit',
//                 allowEditing: false,
//                 caption:      lang["ORIGINATING_BUSINESS_UNIT"]
//             }
//         ];
//         return columns;
//     }
// }
