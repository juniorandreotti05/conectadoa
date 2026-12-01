$sql = @'
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS conectadoa_aula2
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE conectadoa_aula2;

CREATE TABLE IF NOT EXISTS doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE,
    telefone VARCHAR(20),
    data_cadastro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categoria (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS item (
    id_item INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT NOT NULL,
    nome VARCHAR(150) NOT NULL,
    unidade VARCHAR(20) NOT NULL DEFAULT 'unidade',
    CONSTRAINT fk_item_categoria FOREIGN KEY (id_categoria)
        REFERENCES categoria (id_categoria)
);

CREATE TABLE IF NOT EXISTS doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    id_doador INT NOT NULL,
    data_doacao DATE NOT NULL,
    observacao VARCHAR(255),
    CONSTRAINT fk_doacao_doador FOREIGN KEY (id_doador)
        REFERENCES doador (id_doador)
);

CREATE TABLE IF NOT EXISTS doacao_item (
    id_doacao INT NOT NULL,
    id_item INT NOT NULL,
    quantidade INT NOT NULL CHECK (quantidade > 0),
    PRIMARY KEY (id_doacao, id_item),
    CONSTRAINT fk_doacao_item_doacao FOREIGN KEY (id_doacao)
        REFERENCES doacao (id_doacao) ON DELETE CASCADE,
    CONSTRAINT fk_doacao_item_item FOREIGN KEY (id_item)
        REFERENCES item (id_item) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS usuario (
    id_usuario INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    senha_hash CHAR(60) NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario),
    UNIQUE KEY email (email)
);
'@

Set-Content -Path database/schema.sql -Value $sql -Encoding utf8