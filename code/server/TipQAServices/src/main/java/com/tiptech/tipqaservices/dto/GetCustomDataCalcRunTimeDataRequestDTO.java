// LINT_TAG E05337DF55AD60AB7EBD95839742DB734AEBCD45D7D09B0221A56DE6A58F756D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetCustomDataCalcRunTimeDataRequestDTO extends BaseRequestDTO {
    private long ipNumResultPk;
    private long riNumResultPk;

    public void setIpNumResultPk(long ipNumResultPk) {
        this.ipNumResultPk = ipNumResultPk;
    }

    public long getIpNumResultPk() {
        return ipNumResultPk;
    }

    public long getRiNumResultPk() {
        return riNumResultPk;
    }

    public void setRiNumResultPk(long riNumResultPk) {
        this.riNumResultPk = riNumResultPk;
    }
}
