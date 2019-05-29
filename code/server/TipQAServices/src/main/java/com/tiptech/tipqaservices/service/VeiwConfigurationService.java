// LINT_TAG 73AD4611E07E6614EB381EE76E0CA0AC7A1042D8C609408B81230403E72CDFF0
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.ViewConfigurationDAO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationRequestDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "VeiwConfigurationService")
@Scope("singleton")
public class VeiwConfigurationService {

    @Autowired
    private ViewConfigurationDAO viewConfigurationDAO;

    @Autowired
    private SnSetupDAO snSetupDAO;

    public ViewConfigurationResponseDTO viewConfiguration(ViewConfigurationRequestDTO request) throws Exception {
        if(isNull(request)) {
            throw new IllegalArgumentException(objToString(request, ViewConfigurationRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String partNumber = request.getPartNumber();
        String serialNumber = request.getSerialNumber();
        String workOrder = request.getWorkOrder();
        Boolean isSerialised = request.getIsSerialised();
        String ulLotCode = request.getUlLotCode();
        //DAO expects null, not empty strings.
        if("".equals(businessUnit)) {
            businessUnit = null;
        }
        if("".equals(partNumber)) {
            partNumber = null;
        }
        if("".equals(serialNumber)) {
            serialNumber = null;
        }
        if("".equals(workOrder)) {
            workOrder = null;
        }
        Boolean includeNCs = request.getIncludeNCs();
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(businessUnit);
        String snUniqueOrSnPn = snSetup.getSnUniqueOrSnPn();
        String substWorkOrder = snSetup.getSubstWorkOrder();
        String showAllNcViewConfig = snSetup.getShowAllNcViewConfig();
        Boolean showAllNC;
        if("T".equals(showAllNcViewConfig)) {
            showAllNC = true;
        } else {
            showAllNC = false;
        }
        ViewConfigurationResponseDTO response = new ViewConfigurationResponseDTO();
        response.setViewConfigurationList(viewConfigurationDAO.getViewConfig(businessUnit, partNumber, serialNumber, workOrder, substWorkOrder, snUniqueOrSnPn, showAllNC, includeNCs, ulLotCode, isSerialised));
        return response;
    }
}
