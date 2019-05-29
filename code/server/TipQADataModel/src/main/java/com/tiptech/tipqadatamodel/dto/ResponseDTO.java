// LINT_TAG B237654DCC1FDDA2CB03D2417F858DE5F02EFEA90621908C9635E5439D42F8D0
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import lombok.NoArgsConstructor;

@NoArgsConstructor
public class ResponseDTO<T> extends BaseDTO {
    @JsonProperty(value = "data")
    private T data;

    public ResponseDTO(T data) {
        this.setData(data);
        this.setMessage(null);
        this.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
    }

    public ResponseDTO(Exception e) {
        this.setMessage(e.getMessage());
        this.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
    }

    public ResponseDTO(Error e) {
        this.setMessage(e.getMessage());
        this.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
    }

    public T getData() {
        return data;
    }

    public void setData(T d) {
        this.data = d;
    }
}
