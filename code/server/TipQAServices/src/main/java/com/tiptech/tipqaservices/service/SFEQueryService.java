package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.SFQueryDeleteMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteUserRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryDeleteUserResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedRequestDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveUserRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveUserResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
/**
 *
 * @author Paul
 */
@Service( value = "SFEQueryService" )
@Scope( "singleton" )
public class SFEQueryService {

    public SFQuerySaveUserResponseDTO saveUserQuery ( SFQuerySaveUserRequestDTO req ) {
        return new SFQuerySaveUserResponseDTO();
    }

    public SFQueryDeleteUserResponseDTO deleteUserQuery ( SFQueryDeleteUserRequestDTO req ) {
        return new SFQueryDeleteUserResponseDTO();
    }

    public SFQuerySetupResponseDTO getSetup ( String remoteHost, SFQuerySetupRequestDTO req ) {
        return new SFQuerySetupResponseDTO();
    }

    public SFQuerySaveMachineResponseDTO saveMachineQuery ( String remoteHost, SFQuerySaveMachineRequestDTO req ) {
        return new SFQuerySaveMachineResponseDTO();
    }

    public SFQueryDeleteMachineResponseDTO deleteMachineQuery ( String remoteHost, SFQueryDeleteMachineRequestDTO req ) {
        return new SFQueryDeleteMachineResponseDTO();
    }

    public SFQueryGetSavedResponseDTO getSavedQueries ( String remoteHost, SFQueryGetSavedRequestDTO req ) {
        return new SFQueryGetSavedResponseDTO();
    }
}
