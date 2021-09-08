// LINT_TAG 2D2BCCDF11CBC9884191AD2A315ABA57439DC61556FCBD0D43CA048F5D4275F0
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CmRecordDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.CmActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.CmListResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@Service(value = "ChangeManagementService")
@Scope("singleton")
public class ChangeManagementService {

    final static Logger logger = LogManager.getLogger(ChangeManagementService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

//    @Autowired
//    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

//    @Autowired
//    private CmTypeDAO cmTypeDAO;

    @Autowired
    private CmRecordDAO cmRecordDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private ProjectAccess projectAccess;

    public CmListResponseDTO queryCmList(QueryRequestDTO request) throws Throwable {
        CmListResponseDTO response = new CmListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        String cond = projectAccess.createProjectSQL("CM_RECORD.CM_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
        qOptions.getCriteria().add(cond);

        // TODO: need to refactor this part after allowDenyMap item is available for CM module
//        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
//        List<String> cmTypesToView = allowDenyMap.get("CMTypesView");
//        List<String> cmTypesToEdit = allowDenyMap.get("CMTypesEdit");
        List<String> cmTypesToView = new ArrayList<>();
        List<String> cmTypesToEdit = new ArrayList<>();
        cmTypesToView.add("SK"); cmTypesToView.add("CH");

        List<CmListResultDTO> cmRecords = cmRecordDAO.getCmList(userInfo.getSuppliers(),
                userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, cmTypesToView, qOptions,
                maxplus, request.getShowDetail());
        if (!cmRecords.isEmpty() && max > 0 && cmRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            cmRecords.subList(max, cmRecords.size()).clear();
        }

        HashMap<String, String> cmTypesAvailableToViewOnly = new HashMap<>();

        // CmTypes which are available to view and/or edit
        for (String key : cmTypesToView) {
            cmTypesAvailableToViewOnly.put(key, key);
        }

        // Keep CmTypes which are available to view only(not available for edit)
        for (String key : cmTypesToEdit) {
            cmTypesAvailableToViewOnly.remove(key);
        }

        // Mark flag in read only CMs.
        for (CmListResultDTO cmRecord : cmRecords) {
            if (cmTypesAvailableToViewOnly.containsKey(cmRecord.getCmType())) {
                cmRecord.setCmViewOnly(Boolean.TRUE);
            } else {
                cmRecord.setCmViewOnly(Boolean.FALSE);
            }
        }

        response.setCmResultDTOList(cmRecords);

        return response;
    }

    public CmActionHistoryListResponseDTO getCmActionHistoryList(CmActionHistoryListRequestDTO request) {
        CmActionHistoryListResponseDTO response = new CmActionHistoryListResponseDTO();
        response.setCmAgingList(cmRecordDAO.getCmActionHistoryList(request.getCmsn(), request.getBusinessUnit()));
        return response;
    }
}
