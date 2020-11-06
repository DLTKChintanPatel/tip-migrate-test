// LINT_TAG 8BFDA66629B727C245D7BCFEFD73BE33A41653238FD9E0E609876F2EE98EC6F2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class SpcNumResultsRegisterResponseDTO extends BaseRequestDTO {

    List<SpcNumResultRegisterResponseDTO> results;

    public List<SpcNumResultRegisterResponseDTO> getResults() {
        return results;
    }

    public void setResults(List<SpcNumResultRegisterResponseDTO> results) {
        this.results = results;
    }
}
