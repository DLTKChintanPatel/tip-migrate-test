// LINT_TAG 247CDFAC79FC8613373B19750BBC837256A7EB1EFD8CF3EE45EFF845F5794E65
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
