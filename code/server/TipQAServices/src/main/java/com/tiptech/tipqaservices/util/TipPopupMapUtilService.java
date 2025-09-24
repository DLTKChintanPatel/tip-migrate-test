package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.AuditService;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

@Service(value = "TipPopupMapUtilService")
@Scope("singleton")
public class TipPopupMapUtilService {

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CorrectiveActionService correctiveActionService;

    @Autowired
    private AuditService auditService;


    public Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> getTipPopupDataFetchFunctionMap() {
        Map<Long, Function<TipPopupRequestDTO, TipPopupRequestResponseDTO>> tipPopupDataFetchFunctionMap = new HashMap<>();
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue(), nonconformanceService::getNcCaPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_2.getValue(), nonconformanceService::getNcPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue(), nonconformanceService::getNcDisPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_4.getValue(), nonconformanceService::getNcDisPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue(), nonconformanceService::getNcMarineLocationPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_4.getValue(), nonconformanceService::getNcPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_1.getValue(), nonconformanceService::getNcPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_7.getValue(), nonconformanceService::getNcPresipPopup7Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue(), nonconformanceService::getNcConclusionPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_1.getValue(), nonconformanceService::getNcDisPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_2.getValue(), nonconformanceService::getNcDisPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_3.getValue(), nonconformanceService::getNcPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue(), nonconformanceService::getNcGenericPop6Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CONC_PROD_PERMIT_POPUP.getValue(), nonconformanceService::getNcConcProdPermitPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue(), nonconformanceService::getNcPurchasingPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue(), nonconformanceService::getNcGenericPopup5Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(), nonconformanceService::getNcGenericPop10Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue(), nonconformanceService::getNcGenPopup1Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue(), correctiveActionService::getCaConclusionPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP_1.getValue(), nonconformanceService::getNcClsPopup1Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue(), nonconformanceService::getNcFailureLevelPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_DISCREPANCY_POPUP_1.getValue(), correctiveActionService::getCaDiscrepancyPopup1Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue(), correctiveActionService::getCaGeneric2PopupData);
	    tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue(), nonconformanceService::getNcCustInterfacePopupData);
	    tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue(), correctiveActionService::getCaMarineLocationPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(), nonconformanceService::getNcPredispPopup13Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue(), nonconformanceService::getNcCustInterfacePopup2Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue(), nonconformanceService::getNcWorkCenterPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_7.getValue(), nonconformanceService::getNcGenericPopup7Data);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue(), auditService::getAmMarineLocationPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DEVICE_HISTORY_POPUP.getValue(), nonconformanceService::getNcDeviceHistoryPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue(), correctiveActionService::getCaEnvironmentalPopupData);
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_4.getValue(), nonconformanceService::getNcGenericPop4Data);
        // Add more Tip popup data fetch function map entries as needed.
        return tipPopupDataFetchFunctionMap;
    }

    public Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> getTipPopupDataSaveFunctionMap() {
        Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> tipPopupDataSaveFunctionMap = new HashMap<>();
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue(), nonconformanceService::saveNcCaPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_2.getValue(), nonconformanceService::saveNcPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue(), nonconformanceService::saveNcDisPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_4.getValue(), nonconformanceService::saveNcDisPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue(), nonconformanceService::saveNcMarineLocationPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_4.getValue(), nonconformanceService::saveNcPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_1.getValue(), nonconformanceService::saveNcPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_7.getValue(), nonconformanceService::saveNcPresipPopup7Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue(), nonconformanceService::saveNcConclusionPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_1.getValue(), nonconformanceService::saveNcDisPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_2.getValue(), nonconformanceService::saveNcDisPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_3.getValue(), nonconformanceService::saveNcPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue(), nonconformanceService::saveNcGenericPop6Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CONC_PROD_PERMIT_POPUP.getValue(), nonconformanceService::saveNcConcProdPermitPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue(), nonconformanceService::saveNcPurchasingPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue(), nonconformanceService::saveNcGenericPop5Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue(), nonconformanceService::saveNcGenPopup1Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue(), correctiveActionService::saveCaConclusionPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(), nonconformanceService::saveNcGenericPop10Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP_1.getValue(), nonconformanceService::saveNcClsPopup1Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue(), nonconformanceService::saveNcFailureLevelPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_DISCREPANCY_POPUP_1.getValue(), correctiveActionService::saveCaDiscrepancyPopup1Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue(), correctiveActionService::saveCaGeneric2PopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(), nonconformanceService::saveNcPreDisp13PopupData);
	    tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue(), correctiveActionService::saveCaMarineLocationPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue(), nonconformanceService::saveNcCustInterfacePopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue(), nonconformanceService::saveNcCustInterfacePopup2Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue(), nonconformanceService::saveNcWorkCenterPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_7.getValue(), nonconformanceService::saveNcGenericPopup7Data);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue(), auditService::saveAmMarineLocationPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DEVICE_HISTORY_POPUP.getValue(), nonconformanceService::saveNcDeviceHistoryPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue(), correctiveActionService::saveCaEnvironmentalPopupData);
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_4.getValue(), nonconformanceService::saveNcGenericPop4Data);
        // Add more Tip popup data save function map entries as needed.
        return tipPopupDataSaveFunctionMap;
    }

    public Map<Long, Function<TipPopupRequestResponseDTO, TipPopupRequestResponseDTO>> getTipPopupDataSaveGridFunctionMap() {
        Map<Long, Function<TipPopupRequestResponseDTO, TipPopupRequestResponseDTO>> tipPopupDataSaveGridFunctionMap = new HashMap<>();
        tipPopupDataSaveGridFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue(), correctiveActionService::saveCaEnvironmentalWitnessGridData);
        // Add more Tip popup data save grid function map entries as needed.
        return tipPopupDataSaveGridFunctionMap;
    }

    public Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> getTipPopupDataDeleteFunctionMap() {
        Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> tipPopupDataDeleteFunctionMap = new HashMap<>();
        tipPopupDataDeleteFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue(), correctiveActionService::deleteCaEnvironmentalWitnessData);
        // Add more Tip popup data delete function map entries as needed.
        return tipPopupDataDeleteFunctionMap;
    }

    public Map<String, Object> getCommonNcPopupDataFetchMap(TipPopupRequestDTO request) {
        Map<String, Object> commonNcPopupDataFetchMap = new HashMap<>();
        if (!shouldExcludeLetter(request.getPopupId()) || request.isFromReport()) {
            commonNcPopupDataFetchMap.put("ncLetter", request.getLetter());
        }

        if(!StringHelper.isNullorEmpty(request.getBusinessUnit())) {
            commonNcPopupDataFetchMap.put("businessUnit", request.getBusinessUnit());
        } else {
            commonNcPopupDataFetchMap.put("businessUnit", userInfo.getBusinessUnit());
        }

        if (request.getLineNumber() != null  && request.getLineNumber() > 0) {
            if(shouldAddLineNumber(request.getPopupId()) || request.isFromReport()) {
                commonNcPopupDataFetchMap.put("lineNumber", request.getLineNumber());
            }
        } else if(shouldFilterWithDefaultLineNumber(request.getPopupId())) {
            commonNcPopupDataFetchMap.put("lineNumber", 0L);
        }
        // Add more NC popup data fetch map entries as needed.
        return commonNcPopupDataFetchMap;
    }

    public Map<String, Object> getCommonCaPopupDataFetchMap(TipPopupRequestDTO request) {
        Map<String, Object> commonCaPopupDataFetchMap = new HashMap<>();
        if(shouldAddLineNumber(request.getPopupId())) {
            commonCaPopupDataFetchMap.put("caLetter", request.getLetter());
        }
        commonCaPopupDataFetchMap.put("businessUnit", request.getBusinessUnit());
        return commonCaPopupDataFetchMap;
    }

    public Map<String, Object> getCommonAmPopupDataFetchMap(TipPopupRequestDTO request) {
        Map<String, Object> commonCaPopupDataFetchMap = new HashMap<>();
        commonCaPopupDataFetchMap.put("businessUnit", request.getBusinessUnit());
        return commonCaPopupDataFetchMap;
    }

    public Map<Long, String[]> getTipPopupMenuAccessKeyList() {
        Map<Long, String[]> tipPopupMenuAccessKeyListMap = new HashMap<>();
        String[] menuAccessKeyListForNcCaPopup = {"NCtsCauseCorrect349", "NCfrmNcProcess65"};
        String[] menuAccessKeyListForNcPopup = {"NCtsCreatePreNew349","NCtsCreatePreSupRvw349","NCtsCreatePrePredis349", "NCfrmNcProcess65"};
        String[] menuAccessKeyListForNcDisPopup = {"NCtsDisposition349", "NCfrmNcProcess65"};
        String[] menuAccessKeyListForNcConclusionPopup = {"NCfrmNcProcess65", "NCtsCauseCorrect349", "NCtsDisposition349", "NCtsClosure349"};
        String[] menuAccessKeyListForAllNcStatus = {"NCfrmNcProcess65", "NCtsCreatePreNew349",  "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsCauseCorrect349", "NCtsDisposition349", "NCtsClosure349"};
        String[] menuAccessKeyListForNcClsPopup = {"NCfrmNcProcess65", "NCtsClosure349"};
        String[] menuAccessKeyListForNcGenPopup1 = {"NCfrmNcProcess65", "NCtsCauseCorrect349", "NCtsDisposition349",
                "NCtsClosure349", "NCtsCreatePreNew349","NCtsCreatePreSupRvw349","NCtsCreatePrePredis349"};
        String[] menuAccessKeyListForCaConclusionPopup = {"CAfrmCaProcess1", "CAtsFollowup336"};
        String[] menuAccessKeyListForNcPredispositionPopup9 = {"NCfrmNcProcess65", "NCtsCreatePrePredis349", "NCtsDisposition349", "NCtsClosure349"};
        String[] menuAccessKeyListForCaGenericPopup2 = {"CAfrmCaProcess1", "CAtsDiscrepancy336", "CAtsCauseCorrect336", "CAtsFollowup336"};
        String[] menuAccessKeyListForCaDiscrepancyPop1 = {"CAfrmCaProcess1", "CAtsDiscrepancy336", "CAtsCauseCorrect336", "CAtsFollowup336"};
        String[] menuAccessKeyListForCaMarineLocationPopup = {"CAfrmCaProcess1", "CAtsFollowup336", "CAtsDiscrepancy336", "CAtsCauseCorrect336"};

        String[] menuAccessKeyListForNcFailureLevelPopup = {"NCtsCreatePreNew349","NCtsCreatePreSupRvw349","NCtsCreatePrePredis349", "NCfrmNcProcess65", "NCtsDisposition349" };

        String[] menuAccessKeyListForNcWorkCenterPopup = {"NCfrmNcProcess65", "NCtsCreatePrePredis349", "NCtsDisposition349", "NCtsClosure349"};
        String[] menuAccessKeyListForAmMarineLocationPopup = {"AMfrmAMAudit384"};
        String[] menuAccessKeyListForNcDeviceHistoryPopup = {"NCfrmNcProcess65", "NCtsCreatePrePredis349"};
        String[] menuAccessKeyListForCaEnvironmentalPopup = {"CAfrmCaProcess1", "CAtsDiscrepancy336", "CAtsCauseCorrect336"};
        String[] menuAccessKeyListForNcGenPopup4 = {"NCfrmNcProcess65", "NCtsCauseCorrect349", "NCtsDisposition349", "NCtsClosure349"};
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CA_POPUP.getValue(), menuAccessKeyListForNcCaPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_2.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_3.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_4.getValue(), menuAccessKeyListForNcDisPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_MARINE_LOCATION_POPUP_64.getValue(), menuAccessKeyListForNcDisPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_7.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_4.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_1.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CONCLUSION_POPUP.getValue(), menuAccessKeyListForNcConclusionPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_1.getValue(), menuAccessKeyListForNcDisPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DIS_POPUP_2.getValue(), menuAccessKeyListForNcDisPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_3.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_2.getValue(), menuAccessKeyListForAllNcStatus);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CONC_PROD_PERMIT_POPUP.getValue(), menuAccessKeyListForNcClsPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PURCHASING_POPUP_1.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP4.getValue(), menuAccessKeyListForAllNcStatus);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_1.getValue(), menuAccessKeyListForNcGenPopup1);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue(), menuAccessKeyListForCaConclusionPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(), menuAccessKeyListForNcPredispositionPopup9);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CLOSURE_POPUP_1.getValue(), menuAccessKeyListForNcClsPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CUST_INTERFACE_POPUP.getValue(), menuAccessKeyListForAllNcStatus);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_DISCREPANCY_POPUP_1.getValue(), menuAccessKeyListForCaDiscrepancyPop1);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue(), menuAccessKeyListForCaGenericPopup2);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(), menuAccessKeyListForNcPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue(), menuAccessKeyListForCaMarineLocationPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2.getValue(), menuAccessKeyListForAllNcStatus);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue(), menuAccessKeyListForNcWorkCenterPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DISP_POPUP_7.getValue(), menuAccessKeyListForNcDisPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue(), menuAccessKeyListForNcFailureLevelPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue(), menuAccessKeyListForAmMarineLocationPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_DEVICE_HISTORY_POPUP.getValue(), menuAccessKeyListForNcDeviceHistoryPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue(), menuAccessKeyListForCaEnvironmentalPopup);
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_4.getValue(), menuAccessKeyListForNcGenPopup4);
        return tipPopupMenuAccessKeyListMap;
        // Add more NC popup menu Access keys as needed.
    }

    boolean shouldAddLineNumber(long popupId) {
        long[] excludedPopupIds = {
                EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_4.getValue()
        };
        return !Arrays.stream(excludedPopupIds).anyMatch(x -> x == popupId);
    }

    boolean shouldFilterWithDefaultLineNumber(long popupId) {
        long[] popList = {
                EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue(),
        };

        return Arrays.stream(popList).anyMatch(x -> x == popupId);
    }

    boolean shouldExcludeLetter(long popupId) {
        long[] excludedPopupIds = {
                EnumTypes.TIP_POPUPS_TYPES.NC_GENERIC_POPUP_4.getValue()
        };
        return Arrays.stream(excludedPopupIds).anyMatch(x -> x == popupId);
    }
}
