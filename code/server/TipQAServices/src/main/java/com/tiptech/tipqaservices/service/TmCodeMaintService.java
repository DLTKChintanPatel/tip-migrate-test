// LINT_TAG 410BC07EEF54AD61870EFC1E633A36F63C5ED6519268A3F3D4CE60C9DA2E4062
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import com.tiptech.tipqadatamodel.dto.JobTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateResponseDTO;
//import com.tiptech.tipqadatamodel.util.DateUtils;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service(value = "TmCodeMaintService")
public class TmCodeMaintService {
    
//    @Autowired
//    private UserInfo userInfo;
//
//    @Autowired
//    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired 
    private TmCodeMaintDAO tmCodeMaintDAO;
    
    public JobTypeListResponseDTO getJobTypeList(JobTypeListRequestDTO request) throws Exception {
        JobTypeListResponseDTO response = new JobTypeListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setJobCodeList(tmCodeMaintDAO.getJobTypeCodes(request.getJobCode(), request.getJobCodeDesc(), request.getrStatus(), businessUnits));
        return response;
    }

    public JobTypeUpdateResponseDTO updateSaveJobType(JobTypeUpdateRequestDTO request) throws Exception {
        JobTypeUpdateResponseDTO response = new JobTypeUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        TmJobCode jobCode = tmCodeMaintDAO.getJobTypeCode(request.getJobTypeRecord().getJobCode(), businessUnits);
        if (jobCode != null && request.getIsNew() == true) {
            response.setMessage("DUPLICATE_JOB_TYPE");
        } else {
            if(request.getIsNew() == true){
                request.getJobTypeRecord().setRStatus("A");
            }
            tmCodeMaintDAO.saveOrUpdate(request.getJobTypeRecord());
            response.setJobTypeRecord(tmCodeMaintDAO.getJobTypeCode(request.getJobTypeRecord().getJobCode(), businessUnits));
        }

        return response;
    }
    
    public PersonnelClassListResponseDTO getPersonnelClassList(PersonnelClassListRequestDTO request) throws Exception {
        PersonnelClassListResponseDTO response = new PersonnelClassListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setPersonnelClassList(tmCodeMaintDAO.getPersonnelClassList(request.getPersonnelClass(), request.getPersonnelClassDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public PersonnelClassUpdateResponseDTO updateSavePersonnelClass(PersonnelClassUpdateRequestDTO request) throws Exception {
        PersonnelClassUpdateResponseDTO response = new PersonnelClassUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        TmPersonnelClass personnelClass = tmCodeMaintDAO.getPersonnelClass(request.getPersonnelClassRecord().getPersonnelClass(), businessUnits);
        if (personnelClass != null && request.getIsNew() == true) {
            response.setMessage("DUPLICATE_PERSONNEL_CLASS");
        } else {
            if(request.getIsNew() == true){
                request.getPersonnelClassRecord().setRStatus("A");
            }
            tmCodeMaintDAO.saveOrUpdate(request.getPersonnelClassRecord());
            response.setPersonnelClassRecord(tmCodeMaintDAO.getPersonnelClass(request.getPersonnelClassRecord().getPersonnelClass(), businessUnits));
        }

        return response;
    }
}
