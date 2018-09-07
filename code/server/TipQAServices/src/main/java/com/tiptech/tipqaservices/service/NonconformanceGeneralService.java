
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.dto.NcGeneralContractDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.ContractListRequestDTO;
import com.tiptech.tipqaservices.dto.ContractListResponseDTO;
import com.tiptech.tipqaservices.dto.ContractLocationDataResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.context.annotation.Scope;

/**
 *
 * @author Anand
 */

@Service(value = "NonconformanceGeneralService")
@Scope("singleton")
public class NonconformanceGeneralService {
    
    final static Logger logger = LogManager.getLogger(NonconformanceService.class);
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    
    public ContractListResponseDTO getContractList(ContractListRequestDTO request){
        ContractListResponseDTO response = new ContractListResponseDTO();
        
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<NcGeneralContractDataDTO> contractList= nonconformanceGeneralDAO.getContractList(request.getContract() ,businessUnits);
        response.setContractList(contractList);
        
        return response;
    }
    
    public ContractLocationDataResponseDTO getContractLocationData(ContractListRequestDTO request){
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();
        
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GContractLocationRel> contractLocationData= nonconformanceGeneralDAO.getContractLocationData(request.getContract() ,businessUnits);
        response.setContractLocationData(contractLocationData);
        
        return response;
    }
}
