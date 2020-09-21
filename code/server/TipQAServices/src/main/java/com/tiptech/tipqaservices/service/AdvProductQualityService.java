// LINT_TAG 7FC908F1337E1ADFBA732DF9FAF1965670A234D15C4C8989699620000380A762
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.AgingDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;



@Service(value = "AdvProductQualityService")
@Scope("singleton")
public class AdvProductQualityService extends BaseDAO {

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    AgingDAO agingDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private GSetupDAO gSetupDAO;


    public ApqListResponseDTO queryApqList(QueryRequestDTO request) throws Throwable {
        ApqListResponseDTO response = new ApqListResponseDTO();

        GSetup setup = gSetupDAO.getGSetup();
        int max = (int)setup.getMaxRecordCount();
        int maxplus = 0;
        if(max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
//        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
//TODO check if special request necessary
//        if (!qOptions.getSpecialRequests().isEmpty()) {
//            specialHandling(qOptions);
//        }

        //Project access
//        String cond = projectAccess.createProjectSQL("APQ_RECORD.APQ_PROJECT", userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
//        qOptions.getCriteria().add(cond);

        //TODO add allow deny map
//        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
//        List<String> caTypesToView = allowDenyMap.get("CATypesView");
//        List<String> caTypesToEdit = allowDenyMap.get("CATypesEdit");

        List<ApqListResultDTO> tempApqRecords = advProductQualityDAO.getApqList(userInfo.getSuppliers(), userInfo.getRestrictCustomer(), userInfo.getBusinessUnit(), businessUnitList, new ArrayList<>(), null, maxplus);
        if (!tempApqRecords.isEmpty() && max > 0 && tempApqRecords.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
        }
//        List<ApqListResultDTO> caRecords = new ArrayList<>();


//        HashMap<String, String> caTypesAvailableToViewOnly = new HashMap<>();
//
//        //CATypes which are available to view and/or edit
//        for (String key : caTypesToView) {
//            caTypesAvailableToViewOnly.put(key, key);    //Key and value both are same
//        }
//
//        //Keep CATypes which are available to view only(not available for edit)
//        for (String key : caTypesToEdit) {
//            caTypesAvailableToViewOnly.remove(key);    //Key and value both are same
//        }
//
//        //Mark flag in read only CAs.
//        for (CAListResultDTO caRecord : caRecords) {
//            if (caTypesAvailableToViewOnly.containsKey(caRecord.getCaType())) {
//                caRecord.setIsCaViewOnly(Boolean.TRUE);
//            } else {
//                caRecord.setIsCaViewOnly(Boolean.FALSE);
//            }
//        }

        //Set Pwadmin object for CA in response
        ApqPwadmin apqPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), ApqPwadmin.class);


        while (max > 0 && tempApqRecords.size() > max) {
            tempApqRecords.remove(max);
        }
        response.setApqResultDTOList(tempApqRecords);

        response.setApqPwadmin(apqPwAdmin);

        return response;
    }

}
