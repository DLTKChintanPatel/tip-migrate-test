// LINT_TAG 9930B23327219A6FE28C70DC226B16FC6CF39A66FA4CD796A8C3FCF8324F7053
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
