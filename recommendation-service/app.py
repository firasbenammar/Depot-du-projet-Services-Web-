from flask import Flask, jsonify, request
from flask_cors import CORS
import psycopg2
import traceback

app = Flask(__name__)
CORS(app)

def get_db():
    return psycopg2.connect(
        host="127.0.0.1",
        port=5434,
        database="ecommerce",
        user="postgres",
        password="bx2sg45A"
    )

@app.route('/recommendations/<int:product_id>', methods=['GET'])
def get_recommendations(product_id):
    try:
        conn = get_db()
        cur = conn.cursor()
        cur.execute("""
            SELECT DISTINCT c2.product_id, p.designation, p.prixht
            FROM commande c1
            JOIN commande c2 ON c1.client_name = c2.client_name
            JOIN produit p ON p.id = c2.product_id
            WHERE c1.product_id = %s AND c2.product_id != %s
            LIMIT 5
        """, (product_id, product_id))
        rows = cur.fetchall()
        recommendations = [{"id": r[0], "designation": r[1], "prixht": float(r[2])} for r in rows]

        if not recommendations:
            cur.execute("""
                SELECT id, designation, prixht
                FROM produit
                WHERE id != %s
                ORDER BY stockdisponible DESC
                LIMIT 3
            """, (product_id,))
            rows = cur.fetchall()
            recommendations = [{"id": r[0], "designation": r[1], "prixht": float(r[2])} for r in rows]

        cur.close()
        conn.close()
        return jsonify({"product_id": product_id, "recommendations": recommendations})
    except Exception as e:
        return jsonify({"error": str(e), "trace": traceback.format_exc()}), 500

@app.route('/top-products', methods=['GET'])
def top_products():
    try:
        conn = get_db()
        cur = conn.cursor()
        cur.execute("""
            SELECT p.id, p.designation, p.prixht, COUNT(c.id) as order_count
            FROM produit p
            LEFT JOIN commande c ON c.product_id = p.id
            GROUP BY p.id, p.designation, p.prixht
            ORDER BY order_count DESC
            LIMIT 5
        """)
        rows = cur.fetchall()
        products = [{"id": r[0], "designation": r[1], "prixht": float(r[2]), "order_count": r[3]} for r in rows]
        cur.close()
        conn.close()
        return jsonify({"top_products": products})
    except Exception as e:
        return jsonify({"error": str(e), "trace": traceback.format_exc()}), 500

@app.route('/suggestions', methods=['GET'])
def suggestions():
    try:
        budget = request.args.get('budget', 1000, type=float)
        conn = get_db()
        cur = conn.cursor()
        cur.execute("""
            SELECT id, designation, prixht, stockdisponible
            FROM produit
            WHERE prixht <= %s AND stockdisponible > 0
            ORDER BY prixht DESC
            LIMIT 5
        """, (budget,))
        rows = cur.fetchall()
        products = [{"id": r[0], "designation": r[1], "prixht": float(r[2]), "stock": r[3]} for r in rows]
        cur.close()
        conn.close()
        return jsonify({"budget": budget, "suggestions": products})
    except Exception as e:
        return jsonify({"error": str(e), "trace": traceback.format_exc()}), 500

@app.route('/health', methods=['GET'])
def health():
    try:
        conn = get_db()
        conn.close()
        return jsonify({"status": "running", "db": "connected", "service": "Python Recommendation Engine", "port": 5000})
    except Exception as e:
        return jsonify({"status": "error", "db": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)

