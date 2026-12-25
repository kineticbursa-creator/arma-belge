# Arma Ofis belge düzenleyicisi. kok/ : iş akışının derlediği kurulum klasörü.
FROM ubuntu:24.04
LABEL org.opencontainers.image.source=https://github.com/kineticbursa-creator/arma-belge org.opencontainers.image.licenses=MPL-2.0
ENV LC_CTYPE=C.UTF-8
RUN apt-get update && apt-get -y install --no-install-recommends libpng16-16t64 fontconfig adduser cpio tzdata findutils libcap2-bin openssl libpam0g libzstd1 libxcb-shm0 libxcb-render0 libxrender1 libxext6 fonts-noto-cjk ca-certificates hunspell-tr hunspell-en-us hyphen-en-us mythes-en-us && rm -rf /var/lib/apt/lists/*
COPY kok /
RUN setcap cap_fowner,cap_chown,cap_sys_chroot=ep /usr/bin/coolforkit-caps && setcap cap_sys_admin=ep /usr/bin/coolmount && adduser --quiet --system --uid 1001 --group --home /opt/cool cool && rm -rf /opt/cool && mkdir -p /opt/cool/child-roots /opt/cool/cache && fc-cache /opt/collaboraoffice/share/fonts/truetype && coolwsd-systemplate-setup /opt/cool/systemplate /opt/collaboraoffice > /dev/null 2>&1 && touch /var/log/coolwsd.log && chown -R cool:cool /var/log/coolwsd.log /opt/cool /etc/coolwsd && rm -f /etc/coolwsd/proof_key* && chmod g+w /etc/passwd
EXPOSE 9980
USER 1001
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s CMD bash -c 'exec 3<>/dev/tcp/127.0.0.1/9980'
ENTRYPOINT ["/usr/bin/coolwsd", "--use-env-vars", "--o:sys_template_path=/opt/cool/systemplate", "--o:child_root_path=/opt/cool/child-roots", "--o:file_server_root_path=/usr/share/coolwsd", "--o:cache_files.path=/opt/cool/cache", "--o:logging.color=false", "--o:stop_on_config_change=true"]
