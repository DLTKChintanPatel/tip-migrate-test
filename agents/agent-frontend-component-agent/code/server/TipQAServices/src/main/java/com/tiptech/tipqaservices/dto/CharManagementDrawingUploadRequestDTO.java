// LINT_TAG 41FD83B0B507BE1617F2DC5DFBC0616AA60B1F22D348955606F4C3FC24C4010E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CharManagementDrawingUploadRequestDTO extends BaseRequestDTO {

    private long charManagementPk;
    private String fileName;

    public long getCharManagementPk() {
        return charManagementPk;
    }

    public void setCharManagementPk(long charManagementPk) {
        this.charManagementPk = charManagementPk;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }
}
