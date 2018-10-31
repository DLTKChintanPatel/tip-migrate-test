// LINT_TAG CDC9E980EE957ABB8327C7F3791ACD2DE440CC1802E7C439F1784CE06B046D6F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "CaTypeService")
@Scope("singleton")
public class CaTypeService {

    final static Logger logger = LogManager.getLogger(CaTypeService.class);

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    public CaTypeListResponseDTO getCaTypeList(CaTypeRequestDTO request) {
        CaTypeListResponseDTO response = new CaTypeListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CaType> caTypeList = caTypeDAO.getCaTypeList(request.getType(), businessUnitList);
        response.setCaTypeList(caTypeList);
        return response;
    }

    public CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(CaTypeUpdateSaveRequestDTO request) {
        CaTypeUpdateSaveResponseDTO response = new CaTypeUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaType caTypeRecord;
        CaType newCaTypeRecord = new CaType();
        if(!request.isIsNew()) {
            caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getCaTypeRecord().getType());
            if (!isNull(caTypeRecord)) {
                BeanUtils.copyProperties(caTypeRecord, newCaTypeRecord);
            } else {
                response.setMessage("CA_TYPE_NOT_FOUND");
                return response;
            }
        }
        String[] excluded = {"caTypePk", "businessUnit", "typeRev", "revDate", "whoModified"};
        BeanUtils.copyProperties(request.getCaTypeRecord(), newCaTypeRecord, excluded);
        newCaTypeRecord.setTypeRev(newCaTypeRecord.getTypeRev() + 1);
        newCaTypeRecord.setRevDate(utilDAO.getDBCurrentDate());
        newCaTypeRecord.setWhoModified(userInfo.getLoginId());
        caTypeDAO.updateSaveCaTypeRecord(newCaTypeRecord, request.isIsNew());
        caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getCaTypeRecord().getType());
        response.setCaTypeRecord(caTypeRecord);
        return response;
    }

    public BaseDTO deleteCaTypeRecord(CaTypeRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaType caTypeRecord = caTypeDAO.getCaType(businessUnits, request.getType());
        if (!isNull(caTypeRecord)) {
            caTypeDAO.deleteCaTypeRecord(caTypeRecord.getType(), caTypeRecord.getBusinessUnit());
        } else {
            response.setMessage("CA_TYPE_NOT_FOUND");
        }

        return response;
    }

}
