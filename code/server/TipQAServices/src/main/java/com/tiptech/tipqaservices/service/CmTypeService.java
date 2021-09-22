// LINT_TAG 35B2B2B8106A875D7509DBB8EF21D3B1A4D5049ECDA9D0DDC5E8B79D11D54909
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CmTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

@Service(value = "CmTypeService")
@Scope("singleton")
public class CmTypeService {

    final static Logger logger = LogManager.getLogger(CmTypeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private SecurityDAO securityDAO;

    public CmTypeListResponseDTO getCmTypeList(BaseRequestDTO request) {
        CmTypeListResponseDTO response = new CmTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<CmType> cmTypeList = cmTypeDAO.getCmTypeList(businessUnitList);
        response.setCmTypeList(cmTypeList);
        return response;
    }

    public CmTypeHistListResponseDTO getCmTypeHistList(CmTypeRequestDTO request) {
        CmTypeHistListResponseDTO response = new CmTypeHistListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<CmTypeHist> cmTypeHistList = cmTypeDAO.getCmTypeHistList(request.getType(), businessUnitList);
        response.setCmTypeHistList(cmTypeHistList);
        return response;
    }

    public CmTypeSaveOrUpdateResponseDTO saveOrUpdateCmType(CmTypeSaveOrUpdateRequestDTO request) {
        CmTypeSaveOrUpdateResponseDTO response = new CmTypeSaveOrUpdateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getCmType().getBusinessUnit());

        CmType existingCmTypeRecord = cmTypeDAO.getCmType(request.getCmType().getType(), businessUnitList);

        CmType cmType = new CmType();
        if (request.isNewRecord()) {
            if (!isNull(existingCmTypeRecord)) {
                response.setMessage("DUPLICATE_CM_TYPE");
                return response;
            }

            CmTypeHist cmTypeHist = cmTypeDAO.getCmTypeHistByMaxTypeRev(request.getCmType().getType(), businessUnitList);
            if (isNull(cmTypeHist)) {
                BeanUtils.copyProperties(request.getCmType(), cmType);
            } else {
                if (request.getUseHistory() == null) {
                    response.setMessage("DUPLICATE_CM_TYPE_USE_HISTORY");
                    return response;
                } else {
                    if (!request.getUseHistory()) {
                        BeanUtils.copyProperties(request.getCmType(), cmType);
                        cmType.setTypeRev(cmTypeHist.getTypeRev());
                    } else {
                        String[] excluded = {"cmTypePk"};
                        BeanUtils.copyProperties(cmTypeHist, cmType, excluded);
                    }
                }
            }
        } else {
            if (isNull(existingCmTypeRecord)) {
                response.setMessage("CM_TYPE_NOT_FOUND");
                return response;
            } else {
                BeanUtils.copyProperties(existingCmTypeRecord, cmType);
                BeanUtils.copyProperties(request.getCmType(), cmType);
            }
        }

        Date now = dateUtils.getCurrentUTCDate();
        cmType.setDateModified(now);
        cmType.setWhoModified(userInfo.getLoginId());
        cmType.setTypeRev(cmType.getTypeRev() + 1);

        cmTypeDAO.saveOrUpdateCmType(cmType, request.isNewRecord());
        response.setCmType(cmType);

        return response;
    }

    public BaseDTO deleteCmType(CmTypeRequestDTO request) {
        BaseDTO response = new BaseDTO();
        CmType cmType = cmTypeDAO.getCmType(request.getType(), Arrays.asList(request.getBusinessUnit()));
        if (cmType == null) {
            response.setMessage("CM_TYPE_NOT_FOUND");
        } else {
            cmTypeDAO.deleteObject(cmType);
        }
        return response;
    }

    public CmTypeListResponseDTO getCmTypesToCreate(BaseRequestDTO request) {
        CmTypeListResponseDTO response = new CmTypeListResponseDTO();

        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<String> cmTypesToCreate = securityDAO.getUserCMypesCreate(request.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        //Update the allow deny map in userInfo
        allowDenyMap.put("CMTypesCreate", cmTypesToCreate);
        if(cmTypesToCreate.size() > 0) {
            List<CmType> cmTypes = cmTypeDAO.getCmTypeList(cmTypesToCreate, request.getBusinessUnit());
            response.setCmTypeList(cmTypes);
        }
        return response;
    }
}
