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
        tipPopupDataFetchFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(), nonconformanceService::getNcPredispPopup13Data);
        // Add more Tip popup data fetch function map entries as needed.
        return tipPopupDataFetchFunctionMap;
    }

    public Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> getTipPopupDataSaveFunctionMap() {
        Map<Long, Function<TipPopupRequestResponseDTO, BaseDTO>> tipPopupDataSaveFunctionMap = new HashMap<>();
        tipPopupDataSaveFunctionMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(), nonconformanceService::saveNcPreDisp13PopupData);
        // Add more Tip popup data save function map entries as needed.
        return tipPopupDataSaveFunctionMap;
    }

    public Map<String, Object> getCommonNcPopupDataFetchMap(TipPopupRequestDTO request) {
        Map<String, Object> commonNcPopupDataFetchMap = new HashMap<>();
        commonNcPopupDataFetchMap.put("ncLetter", request.getLetter());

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

        String[] menuAccessKeyListForNcPopup = {"NCtsCreatePreNew349","NCtsCreatePreSupRvw349","NCtsCreatePrePredis349", "NCfrmNcProcess65"};
        tipPopupMenuAccessKeyListMap.put(EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_13.getValue(), menuAccessKeyListForNcPopup);
        return tipPopupMenuAccessKeyListMap;
        // Add more NC popup menu Access keys as needed.
    }

    boolean shouldAddLineNumber(long popupId) {
        if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue()) {
            return false;
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue()) {
            return false;
        } else if(popupId == EnumTypes.TIP_POPUPS_TYPES.NC_WORK_CENTER_POPUP.getValue()) {
            return false;
        } else {
            return true;
        }
    }

    boolean shouldFilterWithDefaultLineNumber(long popupId) {
        long[] popList = {
                EnumTypes.TIP_POPUPS_TYPES.NC_PREDISP_POPUP_9.getValue(),
                EnumTypes.TIP_POPUPS_TYPES.NC_FAILURE_LEVEL_POPUP.getValue(),
        };

        return Arrays.stream(popList).anyMatch(x -> x == popupId);
    }
}
