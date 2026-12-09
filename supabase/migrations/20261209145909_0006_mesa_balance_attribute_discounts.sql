/*
# Mesa do Mestre — rebalanceio dos descontos de atributo por classe

1. Funções modificadas
- `attribute_penalty`: valores ajustados — mago: defesa 6→5, agilidade 4→5; arqueiro: força 7→5, defesa 7→8, perícia 4→5. Guerreiro inalterado.

2. Segurança
- Sem mudanças: função IMMUTABLE sem acesso a tabelas.
*/
CREATE OR REPLACE FUNCTION public.attribute_penalty(p_class text,p_attr text) RETURNS int LANGUAGE sql IMMUTABLE SET search_path=public AS $$
  SELECT CASE p_class
    WHEN 'mago' THEN CASE p_attr WHEN 'forca' THEN 8 WHEN 'defesa' THEN 5 WHEN 'agilidade' THEN 5 WHEN 'pericia' THEN 2 ELSE 3 END
    WHEN 'arqueiro' THEN CASE p_attr WHEN 'forca' THEN 5 WHEN 'defesa' THEN 8 WHEN 'agilidade' THEN 2 WHEN 'pericia' THEN 5 ELSE 3 END
    ELSE CASE p_attr WHEN 'forca' THEN 2 WHEN 'defesa' THEN 3 WHEN 'agilidade' THEN 8 WHEN 'pericia' THEN 5 ELSE 5 END
  END
$$;