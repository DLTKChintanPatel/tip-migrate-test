// LINT_TAG DCA469B762302A750934772CA028D6092FA5FD5BF686739E1B4B57BD477D8E4
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

@Service(value = "CmTypeService")
@Scope("singleton")
public class CmTypeService {

    final static Logger logger = LogManager.getLogger(CmTypeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    public CmTypeListResponseDTO getCmTypeList(BaseRequestDTO request) {
        CmTypeListResponseDTO response = new CmTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<CmType> cmTypeList = cmTypeDAO.getCmTypeList(businessUnitList);
        response.setCmTypeList(cmTypeList);
        return response;
    }
}
