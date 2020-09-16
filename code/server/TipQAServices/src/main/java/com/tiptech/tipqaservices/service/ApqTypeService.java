// LINT_TAG 1999204280F81AA703BE008F58EE07B53A77C1B7866DB070F79DA54D45D8CBFB
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;

@Service(value = "ApqTypeService")
@Scope("singleton")
public class ApqTypeService {

    final static Logger logger = LogManager.getLogger(ApqTypeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    public ApqTypeResponseDTO getApqTypeList(BaseRequestDTO request) {
        ApqTypeResponseDTO response = new ApqTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<ApqType> apqTypeList = apqTypeDAO.getApqTypeList(businessUnitList);
        response.setApqTypeList(apqTypeList);
        return response;
    }

    public ApqTypeResponseDTO getApqTypeHistList(ApqTypeRequestDTO request) {
        ApqTypeResponseDTO response = new ApqTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<ApqTypeHist> apqTypeHistList = apqTypeDAO.getApqTypeHistList(request.getType(), businessUnitList);
        response.setApqTypeHistList(apqTypeHistList);
        return response;
    }

    public ApqTypeSaveOrUpdateResponseDTO saveOrUpdateApqType(ApqTypeSaveOrUpdateRequestDTO request) {
        ApqTypeSaveOrUpdateResponseDTO response = new ApqTypeSaveOrUpdateResponseDTO();
        ApqType existingRecord = apqTypeDAO.getApqType(request.getApqType().getType(), request.getApqType().getBusinessUnit());
        ApqType apqType = new ApqType();
        if (request.isIsNew()) {
            if (!isNull(existingRecord)) {
                response.setMessage("DUPLICATE_APQ_TYPE");
                return response;
            }
        } else if (!isNull(existingRecord)) {
            BeanUtils.copyProperties(existingRecord, apqType);
        } else {
            response.setMessage("APQ_TYPE_NOT_FOUND");
            return response;
        }
        BeanUtils.copyProperties(request.getApqType(), apqType);
        Date now = dateUtils.getCurrentDBDate();
        apqType.setDateModified(now);
        apqType.setWhoModified(userInfo.getLoginId());
        apqType.setTypeRev(apqType.getTypeRev() + 1);
        if (request.isIsCommentsUpdated()) {
            apqType.setCommentsMtsn(memoService.saveMemo("APQ", apqType.getBusinessUnit(), request.getComments(), apqType.getCommentsMtsn()));
            // TODO: Update memo hist ?
        }
        apqTypeDAO.saveOrUpdateApqType(apqType, request.isIsNew());
        response.setApqType(apqType);
        return response;
    }
}
