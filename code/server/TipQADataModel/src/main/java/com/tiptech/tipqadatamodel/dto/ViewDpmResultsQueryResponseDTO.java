/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ViewDpmResultsQueryResponseDTO extends BaseDTO{
    private List<ViewDpmResultsResponse> viewDpmResultsList;

    public List<ViewDpmResultsResponse> getViewDpmResultsList() {
        return viewDpmResultsList;
    }

    public void setViewDpmResultsList(List<ViewDpmResultsResponse> viewDpmResultsList) {
        this.viewDpmResultsList = viewDpmResultsList;
    }
    
    
}
