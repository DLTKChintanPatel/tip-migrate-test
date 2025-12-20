'use strict';

import { Injectable } from '@angular/core';
import {TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {SpRIQuality} from "src/sm_client/app/common/dataservice/domain/spRIQuality.model";
import {SpNcRate} from "src/sm_client/app/common/dataservice/domain/spNcRate.model";
import {SpCaRate} from "src/sm_client/app/common/dataservice/domain/spCaRate.model";
import {SpPoDelivery} from "src/sm_client/app/common/dataservice/domain/spPoDelivery.model";
import {SpRIDelivery} from "src/sm_client/app/common/dataservice/domain/spRIDelivery.model";
import {SpSettings} from "src/sm_client/app/common/dataservice/domain/spSettings.model";
import {SupplierNCLineRecords} from "src/sm_client/app/common/dataservice/domain/supplierNCLineRecords.model";
import {SrVendorRateQic} from "src/sm_client/app/common/dataservice/domain/srVendorRateQic.model";
import {SupplierCaTransaction} from "src/sm_client/app/common/dataservice/domain/supplierCaTransaction.model";
import {SupplierPODelivery} from "src/sm_client/app/common/dataservice/domain/supplierPODelivery.model";
import {SupplierRIQuality} from "src/sm_client/app/common/dataservice/domain/supplierRIQuality.model";
import {SupplierRIDelivery} from "src/sm_client/app/common/dataservice/domain/supplierRIDelivery.model";
import {SpQualitative} from "src/sm_client/app/common/dataservice/domain/spQualitative.model";
import {SpBlendMonthMatrix} from "src/sm_client/app/common/dataservice/domain/spBlendMonthMatrix.model";
import {SpBlendMonthSummary} from "src/sm_client/app/common/dataservice/domain/spBlendMonthSummary.model";
import { DomainInterface } from "../../interfaces/domain.interface";

@Injectable({
    providedIn: 'root',
})
export class ProcessMonthlyResultsDomain implements DomainInterface {
    monthlyResultsData = {};
    receivingDeliveryGridData: SupplierRIDelivery[];
    receivingQualityData: SupplierRIQuality[];
    poDeliveriesData: SupplierPODelivery[];
    caTransactionsData: SupplierCaTransaction[];
    ncLineRecordsData: SupplierNCLineRecords[];
    supplierQualitativeRecords: SrVendorRateQic[];
    settings: SpSettings;
    riDelivery: SpRIDelivery;
    riQuality: SpRIQuality;
    poDelivery: SpPoDelivery;
    caRate: SpCaRate;
    ncRate: SpNcRate;
    qualitativeRate: SpQualitative;

    resultType: string;
    currentResultType: string;
    qtyOnTime: number;

    month1Matrix: SpBlendMonthMatrix;
    month3Matrix: SpBlendMonthMatrix;
    month6Matrix: SpBlendMonthMatrix;
    month12Matrix: SpBlendMonthMatrix;
    month1Summary: SpBlendMonthSummary;
    month3Summary: SpBlendMonthSummary;
    month6Summary: SpBlendMonthSummary;
    month12Summary: SpBlendMonthSummary;

    formulaMessage: string;
    partNumber: string;
    supplier: string;
    commodityCode: string;
    supplierDescription: string;
    ratingYear: number;
    ratingMonth: number;

    businessUnit: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    menuAccessKey: string;

    fromDateData: Date;
    toDateData: Date;

    constructor () {
        this.menuAccessKey = 'SRfrmCalcRating3';
        this.tabInfoList = this.getCustomTabInfoList();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.monthlyResultsData = {};
        this.receivingDeliveryGridData = [];
        this.receivingQualityData = [];
        this.poDeliveriesData = [];
        this.caTransactionsData = [];
        this.ncLineRecordsData = [];
        this.supplierQualitativeRecords = [];
        this.settings = {};
        this.settings.srNcScales = [];
        this.settings.srPoScales = [];
        this.settings.srRiScales = [];
        this.riDelivery = {};
        this.riQuality = {};
        this.poDelivery = {};
        this.caRate = {};
        this.ncRate = {};
        this.qualitativeRate = {};

        this.month1Matrix = {};
        this.month3Matrix = {};
        this.month6Matrix = {};
        this.month12Matrix = {};
        this.month1Summary = {};
        this.month3Summary = {};
        this.month6Summary = {};
        this.month12Summary = {};

        this.partNumber = "";
        this.commodityCode = "";
        this.supplier = "";
        this.supplierDescription = "";
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "receivingDelivery",
                "url": "/app/processmonthlyresults/receivingdelivery",
                "title": "RECEIVING_DELIVERY"
            },
            {
                "name": "receivingQuality",
                "url": "/app/processmonthlyresults/receivingquality",
                "title": "RECEIVING_QUALITY"
            },
            {
                "name": "poDelivery",
                "url": "/app/processmonthlyresults/podelivery",
                "title": "PO_DELIVERY"
            },
            {
                "name": "correctiveAction",
                "url": "/app/processmonthlyresults/pmrcorrectiveaction",
                "title": "CORRECTIVE_ACTION"
            },
            {
                "name": "nonconformance",
                "url": "/app/processmonthlyresults/pmrnonconformance",
                "title": "NONCONFORMANCE"
            },
            {
                "name": "qualitative",
                "url": "/app/processmonthlyresults/qualitative",
                "title": "QUALITATIVE"
            },
            {
                "name": "oneMonth",
                "url": "/app/processmonthlyresults/onemonth",
                "title": "ONE_MONTH"
            },
            {
                "name": "threeMonth",
                "url": "/app/processmonthlyresults/threemonth",
                "title": "THREE_MONTH"
            },
            {
                "name": "sixMonth",
                "url": "/app/processmonthlyresults/sixmonth",
                "title": "SIX_MONTH"
            },
            {
                "name": "twelveMonth",
                "url": "/app/processmonthlyresults/twelvemonth",
                "title": "TWELVE_MONTH"
            }
        ]
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

}