// LINT_TAG 8CB08C4C8B10DDF5FCF44AA08077EF97EE836AC3D52F377C0AE872D847F4F5DC
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.node.ArrayNode;

public class ExternalApiSessionTokenResponseDTO {
    String sessionToken;
    ArrayNode errorDetail;

    public String getSessionToken() {
        return sessionToken;
    }

    public void setSessionToken(String sessionToken) {
        this.sessionToken = sessionToken;
    }

    public ArrayNode getErrorDetail() {
        return errorDetail;
    }

    public void setErrorDetail(ArrayNode errorDetail) {
        this.errorDetail = errorDetail;
    }
}
