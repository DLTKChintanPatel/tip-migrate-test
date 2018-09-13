// LINT_TAG 292504306BB8CA15FA1B4BF113F2653CA2D7B97B767E78475C0BB0273FF12A96
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.domain.GContractProgramRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.dto.ContractLocationRelDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ContractProgramRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralContractDataDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.ContractListRequestDTO;
import com.tiptech.tipqaservices.dto.ContractListResponseDTO;
import com.tiptech.tipqaservices.dto.ContractLocationDataResponseDTO;
import com.tiptech.tipqaservices.dto.ContractLocationRelDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ContractLocationRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ContractProgramDataResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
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
    BusinessUnitService businessUnitService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;

    public ContractListResponseDTO getContractList(ContractListRequestDTO request) {
        ContractListResponseDTO response = new ContractListResponseDTO();

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<NcGeneralContractDataDTO> contractList = nonconformanceGeneralDAO.getContractList(request.getContract(), businessUnits);
        response.setContractList(contractList);

        return response;
    }

    public ContractLocationDataResponseDTO getContractLocationData(ContractListRequestDTO request) {
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();
        List<ContractLocationRelDTO> res = new ArrayList();

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        List<GContractLocationRel> contractLocationData = nonconformanceGeneralDAO.getContractLocationData(request.getContract(), businessUnits);

        for (int i = 0; i < contractLocationData.size(); i++) {
            ContractLocationRelDTO obj = new ContractLocationRelDTO();
            GLocationCodes locationCodeData = nonconformanceGeneralDAO.getLocationCodeData(contractLocationData.get(i).getLocateCode(), contractLocationData.get(i).getBusinessUnit());
            PropertyHelper.copyProperties(contractLocationData.get(i), obj);
            obj.setLocateCodeDesc(locationCodeData.getLocateCodeDesc());
            res.add(obj);
        }
        response.setContractLocationData(res);

        return response;
    }

    public ContractLocationDataResponseDTO saveUpdateContractLocationData(ContractLocationRelSaveRequestDTO request) {
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();

        for (int i = 0; i < request.getgContractLocationRel().size(); i++) {
            GLocationCodes locationCodeData = nonconformanceGeneralDAO.getLocationCodeData(request.getgContractLocationRel().get(i).getLocateCode(), request.getgContractLocationRel().get(i).getBusinessUnit());
            if (!isNull(locationCodeData)) {
                nonconformanceGeneralDAO.saveUpdateContractLocationData(request.getgContractLocationRel().get(i));
                ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
                contractListRequestDTO.setContract(request.getContract());
                response = getContractLocationData(contractListRequestDTO);
            } else {
                response.setMessage("ENTER_VALID_LOCATION_CODE");
            }
        }
        return response;
    }

    public ContractLocationDataResponseDTO deleteContractToLocationCode(ContractLocationRelDeleteRequestDTO request) {
        ContractLocationDataResponseDTO response = new ContractLocationDataResponseDTO();

        nonconformanceGeneralDAO.deleteContractLocationData(request.getGContractLocationRelPk());
        ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
        contractListRequestDTO.setContract(request.getContract());
        response = getContractLocationData(contractListRequestDTO);

        return response;
    }

    public ContractProgramDataResponseDTO getContractProgramData(ContractListRequestDTO request) {
        ContractProgramDataResponseDTO response = new ContractProgramDataResponseDTO();
        List<ContractProgramRelDTO> res = new ArrayList();

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        List<GContractProgramRel> contractProgramData = nonconformanceGeneralDAO.getContractProgramData(request.getContract(), businessUnits);

        for (int i = 0; i < contractProgramData.size(); i++) {
            ContractProgramRelDTO obj = new ContractProgramRelDTO();
            GProgramCode programCodeData = nonconformanceGeneralDAO.getProgramCodeData(contractProgramData.get(i).getProgramCode(), contractProgramData.get(i).getBusinessUnit());
            PropertyHelper.copyProperties(contractProgramData.get(i), obj);
            obj.setProgramDesc(programCodeData.getProgramDesc());
            res.add(obj);
        }
        response.setContractProgramData(res);

        return response;
    }

    public ContractProgramDataResponseDTO saveUpdateContractProgramData(ContractProgramRelSaveRequestDTO request) {
        ContractProgramDataResponseDTO response = new ContractProgramDataResponseDTO();

        for (int i = 0; i < request.getgContractProgramRel().size(); i++) {
            GProgramCode programCodeData = nonconformanceGeneralDAO.getProgramCodeData(request.getgContractProgramRel().get(i).getProgramCode(), request.getgContractProgramRel().get(i).getBusinessUnit());
            if (!isNull(programCodeData)) {
                nonconformanceGeneralDAO.saveUpdateContractProgramData(request.getgContractProgramRel().get(i));
                ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
                contractListRequestDTO.setContract(request.getContract());
                response = getContractProgramData(contractListRequestDTO);
            } else {
                response.setMessage("ENTER_VALID_PROGRAM_CODE");
            }
        }
        return response;
    }

    public ContractProgramDataResponseDTO deleteContractToProgramCode(ContractProgramRelDeleteRequestDTO request) {
        ContractProgramDataResponseDTO response = new ContractProgramDataResponseDTO();

        nonconformanceGeneralDAO.deleteContractToProgramCode(request.getGContractProgramRelPk());
        ContractListRequestDTO contractListRequestDTO = new ContractListRequestDTO();
        contractListRequestDTO.setContract(request.getContract());
        response = getContractProgramData(contractListRequestDTO);

        return response;
    }
}
