// LINT_TAG 792A22216ED8A731E80F38BD49F15CE3877A3ECB27AA3FF19490A4864F3288F3
package com.tiptech.tipqadatamodel.dao;

import java.io.*;
import javax.activation.*;

public class BufferedDataSource implements DataSource {

    private byte[] _data;
    private java.lang.String _name;

    public BufferedDataSource(byte[] data, String name) {
        _data = data;
        _name = name;
    }

    public String getContentType() {
        return "application/octet-stream";
    }

    public InputStream getInputStream() throws IOException {
        return new ByteArrayInputStream(_data);
    }

    public String getName() {
        return _name;
    }

    /**
     * Returns an OutputStream from the DataSource
     *
     * @returns OutputStream Array of bytes converted into an OutputStream
     */
    public OutputStream getOutputStream() throws IOException {
        OutputStream out = new ByteArrayOutputStream();
        out.write(_data);
        return out;
    }
}
