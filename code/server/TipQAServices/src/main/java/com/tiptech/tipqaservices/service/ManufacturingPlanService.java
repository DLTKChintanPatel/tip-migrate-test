// LINT_TAG 335A586C739B91128FBE42C02B9A7F2B8BA4E23547C9AADEB255B1005F0C23D2
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GdProgramToLoginDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ManufacturingPlanService")
@Scope("singleton")
public class ManufacturingPlanService {
    @Autowired
    private GdProgramToLoginDAO gdProgramToLoginDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private AccessControlDAO accessControlDAO;
    
    public GdProgramToLoginListResponseDTO getGdProgramToLoginList(GdProgramToLoginListRequestDTO request) {
        GdProgramToLoginListResponseDTO response = new GdProgramToLoginListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setGdProgrmaToLoginList(gdProgramToLoginDAO.getGdProgramToLoginList(request.getProgramCode(), businessUnitList));
        return response;
    }
    
    public BaseDTO saveUpdateGdProgramToLogin(SaveUpdateGdProgramToLoginRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GdProgramToLogin> gdProgramToLoginList = request.getGdProgramToLoginList();
        if(gdProgramToLoginList != null && gdProgramToLoginList.size() > 0) {
            boolean isExist = false;
            for(GdProgramToLogin gdProgramToLogin : gdProgramToLoginList) {
                GdProgramToLogin existingGdProgramToLogin = gdProgramToLoginDAO.getGdProgramToLogin(gdProgramToLogin.getProgramCode(), gdProgramToLogin.getLoginid(), businessUnitList);
                if(existingGdProgramToLogin != null) {
                    isExist = true;
                    break;
                }
            }
            
            if(isExist) {
                response.setMessage("DUPLICATE_PROGRAM_TO_APPROVAL_RELATION");
            } else {
                List<String> loginIds = gdProgramToLoginList.stream()
                        .map(item -> item.getLoginid())
                        .collect(Collectors.toList());
                List<AcIds> acIds = accessControlDAO.getLoginIdRecords(loginIds);
                List<String> existingLoginIds = acIds.stream()
                        .map(item -> item.getLoginid())
                        .collect(Collectors.toList());
                
                if(existingLoginIds.containsAll(loginIds)) {
                    Date currentDate = dateUtils.getCurrentDBDate();
                    gdProgramToLoginList = gdProgramToLoginList.stream().map(item -> {
                        item.setWhoModified(userInfo.getLoginId());
                        item.setDateModified(currentDate);
                        return item;
                    }).collect(Collectors.toList());
                    
                    gdProgramToLoginDAO.saveOrUpdateObjects(gdProgramToLoginList);
                } else {
                    response.setMessage("ENTER_VALID_LOGIN_ID");
                }
            }
        }
        
        return response;
    }
    
    public BaseDTO deleteGdProgramToLogin(DeleteGdProgramToLoginRequestDTO request) {
        BaseDTO response = new BaseDTO();
        gdProgramToLoginDAO.deleteObject(request.getGdProgramToLogin());
        return response;
    }
}
