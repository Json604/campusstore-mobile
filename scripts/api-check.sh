#!/bin/sh
# Calls the Supabase Data API with the PUBLISHABLE key (safe to use in a mobile app). Usage: scripts/api-check.sh
URL=${EXPO_PUBLIC_SUPABASE_URL:?set EXPO_PUBLIC_SUPABASE_URL (your project URL)}
KEY=${EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY:?set EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY (publishable key only, never a secret key)}
get() { echo "\$ GET $1"; curl -s -m 30 -w "\nHTTP %{http_code}\n" "$URL/rest/v1/$1" -H "apikey: $KEY" -H "Authorization: Bearer $KEY"; echo; }
write() { echo "\$ $1 $2  body=$3"; curl -s -m 30 -w "\nHTTP %{http_code}\n" -X "$1" "$URL/rest/v1/$2" -H "apikey: $KEY" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -H "Prefer: return=representation" ${3:+-d "$3"}; echo; }
case "$1" in
  read) get "category?select=*&order=id"; get "products?select=*&category_id=eq.3&order=id"; get "products?select=id,name,price&price=lt.100&order=price";;
  write) write POST products '{"name":"HACK","image":"https://x.test/a.png","quantity":"1","price":1,"category_id":1}'
         write PATCH "products?id=eq.1" '{"price":0.01}'
         write DELETE "products?id=eq.1" '';;
  *) get "category?select=*&order=id"; get "products?select=*&order=id";;
esac
