// LINT_TAG A56FB2CFDB61F860C01DF9AC3ECDAE5A78B31A67B72881625AE65E8244D917E6
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ApqTypeHistListResponseDTO;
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

    public ApqTypeHistListResponseDTO getApqTypeHistList(ApqTypeRequestDTO request) {
        ApqTypeHistListResponseDTO response = new ApqTypeHistListResponseDTO();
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
