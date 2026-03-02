const { db } = require('../config/database-sqlite');

class Residence {
  static async getAll() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM residences ORDER BY created_at DESC', (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  static async getById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM residences WHERE id = ?', [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  static async create(residence) {
    return new Promise((resolve, reject) => {
      const { name, address, image, status } = residence;
      db.run(
        'INSERT INTO residences (name, address, image, status) VALUES (?, ?, ?, ?)',
        [name, address, image, status],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ insertId: this.lastID });
          }
        }
      );
    });
  }

  static async update(id, residence) {
    return new Promise((resolve, reject) => {
      const { name, address, image, status } = residence;
      db.run(
        'UPDATE residences SET name = ?, address = ?, image = ?, status = ? WHERE id = ?',
        [name, address, image, status, id],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ affectedRows: this.changes });
          }
        }
      );
    });
  }

  static async delete(id) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM residences WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ affectedRows: this.changes });
        }
      });
    });
  }
}

module.exports = Residence;
