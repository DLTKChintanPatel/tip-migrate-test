// LINT_TAG BB99E10CCD5611499E9DEED36F764FC27928973B5BC339D9A3811705CFDA77C7
package com.tiptech.tipqadatamodel.dto;

import java.net.HttpURLConnection;

public class ExternalApiConnectionResponseDTO {
    int responseCode;
    HttpURLConnection connection;

    public int getResponseCode() {
        return responseCode;
    }

    public void setResponseCode(int responseCode) {
        this.responseCode = responseCode;
    }

    public HttpURLConnection getConnection() {
        return connection;
    }

    public void setConnection(HttpURLConnection connection) {
        this.connection = connection;
    }
}
