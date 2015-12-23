/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqaweb.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaweb.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaweb.enums.ValidationType;
import com.tiptech.tipqaweb.util.ResultAndMessage;
import java.math.BigDecimal;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */
@Service
@Scope("singleton")
public class ValidationService {

    private static final String WARNING = "WARNING: ";
    private static final String ERROR = "ERROR: ";
    private static final String NOT_FOUND = "The %s, %s, could not be found.";
    private static final String REQUIRED = "The %s field requires a value.";

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private UserService userService;

    public ResultAndMessage validatePart(String aPartNumber, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (aValidationType.equals(ValidationType.Off)) {
            resultPair.isSuccessful = true;
        } else {
            if (aValidationType.equals(ValidationType.NullAllow) && (isNull(aPartNumber) || aPartNumber.isEmpty())) {
                resultPair.isSuccessful = true;
            } else {
                GItemMaster aPartRecord = itemDAO.getItemMaster(aPartNumber, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));

                resultPair.isSuccessful = (!isNull(aPartRecord) && aPartNumber.equals(aPartRecord.getPartNumber()));
            }
        }

        if (!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "part number", aPartNumber);
        }

        return resultPair;
    }

    public PartNumberValidationResponseDTO validatePartNumber(String partNumber, String businessUnit, String masterBusinessUnit) {
        PartNumberValidationResponseDTO partNumberValidationResponseDTO = new PartNumberValidationResponseDTO();
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnit, masterBusinessUnit);
        if (gItemMaster == null) {
            partNumberValidationResponseDTO.setIsValid(false);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
        } else {
            partNumberValidationResponseDTO.setIsValid(true);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
            partNumberValidationResponseDTO.setTraceBySerialNumber(gItemMaster.getTraceBySerialNumber());
            partNumberValidationResponseDTO.setTraceByHeatCode(gItemMaster.getTraceByHeatCode());
            partNumberValidationResponseDTO.setTraceByLotCode(gItemMaster.getTraceByLotCode());
        }
        return partNumberValidationResponseDTO;
    }

    public ResultAndMessage validateFactory(String aFactory, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (aValidationType.equals(ValidationType.Off)) {
            resultPair.isSuccessful = true;
        } else {
            if (aValidationType.equals(ValidationType.NullAllow) && (isNull(aFactory) || aFactory.isEmpty())) {
                resultPair.isSuccessful = true;
            } else {
                GFactoryCode aFactoryRecord = factoryDAO.getFactory(aFactory, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));

                resultPair.isSuccessful = (!isNull(aFactoryRecord) && aFactory.equals(aFactoryRecord.getFactoryCode()));
            }
        }

        if (!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "factory code", aFactory);
        }

        return resultPair;
    }

    private String constructFailMessage(ValidationType aValidationType, String aField, String aValue) {
        String result;

        if (aValidationType.equals(ValidationType.Lookup)) {
            result = WARNING;
        } else {
            result = ERROR;
        }

        if (aValidationType.equals(ValidationType.NullAllow)) {
            result += String.format(REQUIRED, aField);
        } else {
            result += String.format(NOT_FOUND, aField, aValue);
        }

        return result;
    }

    public UlLlDupCheckResponseDTO upperLevelLowerLevelDupCheck(TraceableConfigurationGetRequestDTO requestDTO) {
        UlLlDupCheckResponseDTO ulLlDupCheckResponseDTO = new UlLlDupCheckResponseDTO();
        BeanUtils.copyProperties(ulLlDupCheckResponseDTO, requestDTO);
        int compareDups = 0;

        List<SnUpperLevel> snUpperLevelList = itemDAO.getLevels(requestDTO.getBusinessUnit(), requestDTO.getSerialNumber(), requestDTO.getUlsn(), requestDTO.getPartNumber());
        if (snUpperLevelList.isEmpty()) {
            ulLlDupCheckResponseDTO.setResult(false);
            return ulLlDupCheckResponseDTO;
        } else {
            SnUpperLevel snUpperLevel = snUpperLevelList.get(0);
            ulLlDupCheckResponseDTO.setResult(true);
            ulLlDupCheckResponseDTO.setUlPartNumber(snUpperLevel.getUlPartNumber());
            ulLlDupCheckResponseDTO.setUlSerialNumber(snUpperLevel.getUlSerialNumber());
            ulLlDupCheckResponseDTO.setUlRev(snUpperLevel.getUlRev());

            GItemMaster gItemMaster = itemDAO.getItemMaster(requestDTO.getSerialNumber(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
            if (gItemMaster != null && gItemMaster.getAllowDupLLForQty() != null && (gItemMaster.getAllowDupLLForQty().compareTo(new BigDecimal(0L)) > 0)) {
                BigDecimal dupCount = itemDAO.getUlLlDupCount(requestDTO.getSerialNumber(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber());
                if (dupCount != null) {
                    compareDups = dupCount.compareTo(gItemMaster.getAllowDupLLForQty());
                    if (compareDups < 0) {
                        ulLlDupCheckResponseDTO.setResult(true);
                    } else {
                        ulLlDupCheckResponseDTO.setResult(false);
                    }
                }
            }
        }
        return ulLlDupCheckResponseDTO;
    }

}
