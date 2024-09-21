import { AfterViewInit, ChangeDetectorRef, Component, DoCheck, EventEmitter, Input, OnChanges, OnInit, Output, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { SfeTipQaUiElement } from "../../shopFloorExecution/shopFloorExecution.types";
import $log from 'hlog';
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { TipGridDataSource } from "../../tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../common/enums-angular";

@Component({
    selector: "spec-inst-with-data-segments",
    templateUrl: "./specInstWithDataSegments.html"
})
export class SpecInstWithDataSegmentsComponent extends BaseComponentController implements OnInit, AfterViewInit {

    @Input() customElementList: SfeTipQaUiElement[] | string;
    @Input() screenName: string;
    @Input() parentScope: any;
    @Input() lang: any;

    @Output() deleteSegmentClicked = new EventEmitter<any>();

    angularDataService: AngularDataService;

    customDataCalcGridContainer: string;
    timeLapseEventListGridConainer: string;
    
    @ViewChildren("customDataCalcInstGrid") customDataCalInstDataGrids: QueryList<GridComponent>;
    @ViewChildren("sfeTimeLapseInstGrid") sfeTimeLapseInstDataGrids: QueryList<GridComponent>;
    @ViewChild('customDataCalcGridComponent') customDataCalcGridComponent: GridComponent;
    @ViewChild('timeLapseEventListGridComponent') timeLapseEventListGridComponent: GridComponent;

    constructor(public tipSharedService: TipSharedService, private changeDetectorRef: ChangeDetectorRef) {
        super("specInstWithDataSegments", tipSharedService.angularDataService, tipSharedService.uiRouter, null, tipSharedService);
        this.angularDataService = this.tipSharedService.angularDataService;
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_CODE_GRID_CONTAINER;
        this.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
    }

    ngOnInit() {
        //$log.info("spec inst with data segments, customElementList: " + this.customElementList);
        this.changeDetectorRef.detectChanges();
    }

    ngAfterViewInit(): void {
        // this.prepareInputsForSpecInst();
        // this.changeDetectorRef.detectChanges();
    }

    // ngAfterViewChecked(): void {
    //     this.prepareInputsForSpecInst();
    //     this.changeDetectorRef.detectChanges();
    // }

    ngOnChanges() {
        this.prepareInputsForSpecInst();
    }

    prepareInputsForSpecInst() {
        if(!lodash.isEmpty(this.customElementList) && (typeof this.customElementList) == "string") {
            this.customElementList = JSON.parse(this.customElementList as string);
        }
        if(this.screenName == "specificInstructions" || this.screenName == "workInstructions") {
            this.parentScope = !lodash.isEmpty(this.angularDataService.getSpecificInstructionScopeForRenderingDs()) 
                ? this.angularDataService.getSpecificInstructionScopeForRenderingDs() : {};
        }
        if(!lodash.isEmpty(this.lang) && (typeof this.lang) == "string") {
            this.lang = JSON.parse(this.lang);
        }
    }

    deleteElement(element) {
        if(this.deleteSegmentClicked) {
            this.deleteSegmentClicked.emit(element);
        }
    }

    isViewOnlyForSpecInstructions() {
        if(this.screenName) {
            if(this.screenName == "specificInstructions") {
                return !this.parentScope.canEditOrDeleteSpecificInstruction();
            } else if(this.screenName == "workInstructions") {
                return !this.parentScope.canEditOrDeleteSpecificInstruction()
            }
        }
        return true;
    }

}