create table vacinas(
    id_vacina int generated always as identity primary key,
    nome varchar(100),
    descricao varchar(100),
    fabricante varchar(100),
    validade date,
    doses int
)