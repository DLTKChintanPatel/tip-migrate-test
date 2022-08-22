// LINT_TAG 8BE2CF274AB7D9801583485C285283BC3FCCF6F1D4FEBAC8422E79D24045B656
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ServerIpResponseDTO extends BaseDTO {
    String ipAddress;
    int port;
    String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getIpAddress() {
        return ipAddress;
    }

    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }

    public int getPort() {
        return port;
    }

    public void setPort(int port) {
        this.port = port;
    }
}
