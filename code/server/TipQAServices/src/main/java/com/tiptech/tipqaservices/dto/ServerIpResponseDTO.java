// LINT_TAG 6D98864D1BBD8FA1FBC4B8D04F0464C9B9199AD3ADCF55CCAAD90EF71C5F3619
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
