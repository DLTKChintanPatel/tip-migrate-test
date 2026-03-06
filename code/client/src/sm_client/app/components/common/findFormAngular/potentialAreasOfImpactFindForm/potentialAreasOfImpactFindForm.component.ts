import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { RskPotAreaOfImpact } from 'src/sm_client/app/common/dataservice/domain/rskPotAreaOfImpact.model';

@Component({
  selector: 'tip-potential-areas-of-impact-find-form',
  templateUrl: './potentialAreasOfImpactFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})
export class PotentialAreasOfImpactFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<RskPotAreaOfImpact[]>();
    multiSelect: boolean = false;
    findFormData: PotentialAreasOfImpactFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<RskPotAreaOfImpact> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    potentialAreasOfImpactMRUValues: string[];
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
        this.potentialAreasOfImpactMRUValues = this.angularDataService.getMRUList("potentialAreasOfImpactMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "potentialAreasOfImpactListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getPotentialAreasOfImpactListGridColumns(), 
                this.multiSelect, 
                this.potentialAreasOfImpactGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getPotentialAreasOfImpactListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'potAreaOfImpactName',
                "caption":   this.lang()?.POTENTIAL_AREA_OF_IMPACT
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
    ];

        return columns;
    }

    findPotentialAreasOfImpact() {
        this.gridInfo.gridData = [];
        if ( this.findFormData.potentialAreasOfImpact ) {
            this.angularDataService.addMRUEntry( "potentialAreasOfImpactMRU", this.findFormData.potentialAreasOfImpact );
        }
        let params = {
            "potAreaOfImpactName": this.findFormData.potentialAreasOfImpact,
            "rStatus":             'A',
            "businessUnit":        this.userData.businessUnit
        };
        this.angularDataService.getPotentialAreasOfImpactList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.potentialAreasOfImpactList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    potentialAreasOfImpactGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    potentialAreasOfImpactGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type PotentialAreasOfImpactFindFormType = {
    potentialAreasOfImpact?: string;
}// Missing CommonModule export
