// LINT_TAG 28A5BEE4D6191A6DBABBE9E63A680F384765789A64CA7A3DC7AB44CB60E90046
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ActionCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO {

    private String actionCode;

    public String getActionCode() {
        return actionCode;
    }

    public void setActionCode(String actionCode) {
        this.actionCode = actionCode;
    }
}
