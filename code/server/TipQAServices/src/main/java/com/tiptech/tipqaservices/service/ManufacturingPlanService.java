// LINT_TAG 3FFB684892FA6D49E81F21E7AAFB10E3344A0F0D0BFA4B4E068F719719A80C2A
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GdProgramToLoginDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginResponseDTO;
import java.sql.SQLException;
import java.util.List;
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
    
    public SaveUpdateGdProgramToLoginResponseDTO saveUpdateGdProgramToLogin(SaveUpdateGdProgramToLoginRequestDTO request) throws SQLException {
        SaveUpdateGdProgramToLoginResponseDTO response = new SaveUpdateGdProgramToLoginResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GdProgramToLogin gdProgramToLogin = request.getGdProgramToLogin();
        if(gdProgramToLogin != null) {
            GdProgramToLogin existingGdProgramToLogin = gdProgramToLoginDAO.getGdProgramToLogin(gdProgramToLogin.getProgramCode(), gdProgramToLogin.getLoginid(), businessUnitList);
            if(existingGdProgramToLogin == null) {
                AcIdsBum loginId = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(gdProgramToLogin.getLoginid(), gdProgramToLogin.getOrigBusinessUnit());
                if(loginId != null) {
                    gdProgramToLogin.setWhoModified(userInfo.getLoginId());
                    gdProgramToLogin.setDateModified(dateUtils.getCurrentDBDate());
                    gdProgramToLoginDAO.saveOrUpdate(gdProgramToLogin);
                    response.setGdProgramToLogin(gdProgramToLoginDAO.getGdProgramToLogin(gdProgramToLogin.getProgramCode(), gdProgramToLogin.getLoginid(), businessUnitList));
                } else {
                    response.setMessage("ENTER_VALID_LOGIN_ID");
                }
                
            } else {
                response.setMessage("DUPLICATE_PROGRAM_TO_APPROVAL_RELATION");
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
