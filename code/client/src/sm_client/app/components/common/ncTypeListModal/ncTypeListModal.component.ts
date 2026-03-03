
import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "../enums-angular";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
    selector: "tip-nc-type-list-modal",
    templateUrl: "./ncTypeListModal.html",
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class NcTypeListModal implements AfterViewInit {

    @Input() currentNcType?: string;
    lang = input<any>();
    @Output() onOkClicked = new EventEmitter<NcTypeExtDTO[]>();
    @Output() onCancelClicked = new EventEmitter<any>();

    @ViewChild('ncTypeListGrid') ncTypeListGrid: GridComponent;

    angularDataService: AngularDataService;
    firstLoad: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    modalTitle: string;
	ncTypeListGenericName: string;
    ncTypeListGridConfig: TipGridConfig<NcTypeExtDTO>;
	ncTypeListGridContainer: string;
    ncTypeListGridData: NcTypeExtDTO[] = [];
    ncTypeListGridHelper: GridHelper;
    userData: any;

    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
        this.angularDataService = angularDataService;
        this.firstLoad = false;
        this.messageDialogBoxService = messageDialogBoxService;
        this.ncTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.userData = angularDataService.getUser().getUserData();
    }

    ngAfterViewInit(): void {
        this.ncTypeListGridHelper = new GridHelper(this.angularDataService, this.ncTypeListGridContainer, this.ncTypeListGenericName, this.ncTypeListGrid.getGridInstance());
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs(this.ncTypeListGridContainer, this.ncTypeListGridHelper);
    }

    showModal(ncTypeListParams: NcTypeListParams): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.modalTitle = this.lang()?.[ncTypeListParams.modalTitle];
        if(!this.firstLoad) {
            this.getNcTypeList(ncTypeListParams).then(response => {
                if(response) {
                    this.firstLoad = true;
                    showModal('#NcTypeList');
                    setTimeout(() => {
                        this.ncTypeListGrid.getGridInstance().refresh();
                    }, 100);
                }
            });
        } else {
            this.firstLoad = true;
            showModal('#NcTypeList');
            setTimeout(() => {
                this.ncTypeListGrid.getGridInstance().refresh();
            }, 100);
        }
    }

    getNcTypeList(ncTypeListParams: NcTypeListParams): Promise<boolean> {
        let request: NcTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  ncTypeListParams.modLinkFrom,
            "typeSrClass":  ncTypeListParams.typeSrClass
        };
        return firstValueFrom(this.angularDataService.getNcTypeList(request).pipe(map(response => response.body))).then(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else if(!listNullOrEmpty(data.ncTypeList)) {
                this.ncTypeListGridData = data.ncTypeList;
                if(ncTypeListParams.filterCurrentNcType) {
                    for (let i = 0; i < this.ncTypeListGridData.length; i++) {
                        if (this.ncTypeListGridData[i].typeCode == this.currentNcType) {
                            this.ncTypeListGridData.splice(i, 1);
                            break;
                        }
                    }
                } else if (ncTypeListParams.isAppliedToShopFloor) {
                    this.ncTypeListGridData = this.ncTypeListGridData.filter((type) => {
                        if (type.appliesToShopFloor == 'T') {
                            return type;
                        }
                    });
                }
                return Promise.resolve(true);
            }
        });
    }

    getNcTypeListGridConfigs(container: string, gridHelper: GridHelper): TipGridConfig<NcTypeExtDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(container);
        gridConfig.columns = this.getNcTypeListGridColumns();

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0 || this.firstLoad) {
                this.firstLoad = false;
                if (!listNullOrEmpty(this.ncTypeListGridData)) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    hideModal("#NcTypeList");
                    this.onOkClicked.emit(e.component.getSelectedRowsData());
                }
            }
        };

        gridConfig.onKeyDown = (e) => {
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter') {
                e.handled = true;
                hideModal("#NcTypeList");
                this.onOkClicked.emit(e.component.getSelectedRowsData());
            }
        };

        gridConfig.stateStoring = gridHelper.initGridStateStoring();
        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
    
    getNcTypeListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   this.lang()?.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   this.lang()?.NC_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   this.lang()?.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    clickCancel(): void {
        hideModal("#NcTypeList");
        this.onCancelClicked.emit();
    }

    clickOk(): void {
        this.onOkClicked.emit(this.ncTypeListGrid.getGridInstance().getSelectedRowsData());
    }

    typeSelectOkEnabled(): boolean {
        return (
            (!listNullOrEmpty(this.ncTypeListGridData)) || 
            (!listNullOrEmpty(this.ncTypeListGrid?.getGridInstance().getSelectedRowsData()))
        );

    }
}

export type NcTypeListParams = {
    modLinkFrom?: string;
    typeSrClass?: string;
    modalTitle?: string;
    filterCurrentNcType?: boolean;
    isAppliedToShopFloor?: boolean;
}
