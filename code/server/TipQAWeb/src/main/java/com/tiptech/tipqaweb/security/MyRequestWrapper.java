package com.tiptech.tipqaweb.security;
import jakarta.servlet.http.HttpServletRequestWrapper;
import java.io.IOException;
import jakarta.servlet.http.HttpServletRequest;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import jakarta.servlet.ServletInputStream;
import java.io.ByteArrayInputStream;
import com.tiptech.tipqaweb.security.model.AESUtil;
import jakarta.servlet.ReadListener;
import jakarta.servlet.http.HttpSession;



public class MyRequestWrapper extends HttpServletRequestWrapper {
    private final String body;
    AESUtil aesUtil = new AESUtil();

    public MyRequestWrapper(HttpServletRequest request) throws IOException {
        super(request);
        StringBuilder stringBuilder = new StringBuilder();
        BufferedReader bufferedReader = null;
        try {
            InputStream inputStream = request.getInputStream();
            if (inputStream != null) {
                bufferedReader = new BufferedReader(new InputStreamReader(inputStream));
                char[] charBuffer = new char[128];
                int bytesRead = -1;
                while ((bytesRead = bufferedReader.read(charBuffer)) > 0) {
                    stringBuilder.append(charBuffer, 0, bytesRead);
                }
            } else {
               stringBuilder.append("");
            }
        } catch (IOException ex) {
            throw ex;
        } finally {
            if (bufferedReader != null) {
                try {
                    bufferedReader.close();
                } catch (IOException ex) {
                    throw ex;
                }
            }
        }

        String encryptData = stringBuilder.toString();
        String deCryptData = null;
        HttpSession currentSession = ((HttpServletRequest) request).getSession();

        if (encryptData != null && !encryptData.isEmpty()  && currentSession != null) {
            deCryptData =aesUtil.decrypt((String)currentSession.getAttribute("passphrase"),encryptData.replace("\"", ""));

        }else {
            deCryptData = encryptData;
        }
        body = deCryptData;

    }

    @Override
    public ServletInputStream getInputStream() throws IOException {
        final ByteArrayInputStream byteArrayInputStream = new ByteArrayInputStream(body.getBytes());
        ServletInputStream servletInputStream = new ServletInputStream() {
            @Override
            public boolean isFinished() {
                return false;
            }

            @Override
            public boolean isReady() {
                return false;
            }

            @Override
            public void setReadListener(ReadListener readListener) {

            }

            public int read() throws IOException {
                return byteArrayInputStream.read();
            }
        };
        return servletInputStream;
    }

    @Override
    public BufferedReader getReader() throws IOException {
        return new BufferedReader(new InputStreamReader(this.getInputStream()));
    }

    public String getBody() {
        return this.body;
    }


}
